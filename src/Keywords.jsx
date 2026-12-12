import React, {useEffect, useMemo, useRef} from 'react';
import {useBrowse} from './Browse';
import './keywords.css';

const colors = ['#7d244b', '#644853', '#934c6d', '#ad6a87', '#785660'];
const sizes = [14, 18, 15, 23, 16, 20, 13];
const spiral = Array.from({length: 420}, (_, index) => {
 const angle = index * Math.PI * (3 - Math.sqrt(5));
 const radius = Math.sqrt(index / 419) * .55;
 return [Math.cos(angle) * radius, Math.sin(angle) * radius];
});

function getKeywords(papers) {
 const keywords = new Map();
 for (const paper of papers) {
  for (const term of paper.keywords ?? []) {
   const label = term.trim().replace(/\s+/g, ' ');
   if (!label) continue;
   const key = label.toLowerCase();
   const keyword = keywords.get(key);
   if (keyword) {
    keyword.count++;
   } else {
    // Stable variation keeps the initial cloud consistent across visits and resizes.
    let seed = 2166136261;
    for (const character of key) seed = Math.imul(seed ^ character.codePointAt(0), 16777619);
    keywords.set(key, {label, count: 1, seed: seed >>> 0});
   }
  }
 }
 const ordered = [...keywords.values()].sort((a, b) => b.count - a.count || a.seed - b.seed);
 const recurring = ordered.filter(word => word.count > 1);
 const unique = ordered.filter(word => word.count === 1);
 return [
  ...recurring.flatMap((word, index) => [word, ...unique.slice(index * 3, index * 3 + 3)]),
  ...unique.slice(recurring.length * 3)
 ];
}

function findPosition(word, placed, width, height) {
 for (const [dx, dy] of spiral) {
  const x = width * (.5 + dx);
  const y = height * (.5 + dy);
  if (x < word.halfWidth || x > width - word.halfWidth || y < word.halfHeight || y > height - word.halfHeight) continue;
  const overlaps = placed.some(other => Math.abs(x - other.x) < word.halfWidth + other.halfWidth &&
   Math.abs(y - other.y) < word.halfHeight + other.halfHeight);
  if (!overlaps) return {...word, x, y};
 }
 return null;
}

function layoutCloud(context, keywords, width, height, fontFamily) {
 const tileWidth = Math.min(720, Math.max(320, width * .72));
 const scale = Math.max(.82, Math.min(1.1, width / 1200 + .38));
 const words = [];
 let length = 0;
 let placed = [];

 const finishTile = () => {
  const left = Math.min(...placed.map(word => word.x - word.halfWidth));
  const right = Math.max(...placed.map(word => word.x + word.halfWidth));
  words.push(...placed.map(word => ({...word, x: word.x - left + length})));
  length += right - left + 10;
  placed = [];
 };

 for (const {label, count, seed} of keywords) {
  const size = (sizes[seed % sizes.length] + Math.min(15, (count - 1) * 6)) * scale;
  const font = `${count > 1 ? 700 : 400} ${size}px ${fontFamily}`;
  context.font = font;
  const wordWidth = Math.min(context.measureText(label).width, width * .84, tileWidth - 16);
  const word = {
   label, width: wordWidth, halfWidth: wordWidth / 2 + 8, halfHeight: size / 2 + 6, font,
   color: count >= 3 ? '#87043f' : colors[seed % colors.length],
   phase: (seed % 360) * Math.PI / 180, sway: .9 + (seed % 4) * .25
  };
  const position = findPosition(word, placed, tileWidth, height);
  if (position) placed.push(position);
  else {
   finishTile();
   placed.push({...word, x: tileWidth / 2, y: height / 2});
  }
 }
 if (placed.length) finishTile();
 return {words, length};
}

function pointerPosition(event) {
 const rect = event.currentTarget.getBoundingClientRect();
 return {x: event.clientX - rect.left, y: event.clientY - rect.top};
}

function keywordAt(words, point) {
 return words.find(word => Math.abs(word.x - point.x) <= word.hitWidth && Math.abs(word.y - point.y) <= word.hitHeight);
}

function updateCursor(canvas, words, point) {
 const cursor = point && keywordAt(words, point) ? 'pointer' : '';
 if (canvas.style.cursor !== cursor) canvas.style.cursor = cursor;
}

function KeywordCloud({keywords, onSelectKeyword}) {
 const ref = useRef(null);
 const motion = useRef({elapsed: 0, distance: 0, speedScale: 1, hovered: false});
 const paintedWords = useRef([]);
 const pointer = useRef(null);
 const pressedKeyword = useRef(undefined);

 useEffect(() => {
  const canvas = ref.current;
  const context = canvas.getContext('2d');
  if (!context) return;
  const flow = motion.current;

  let frame = 0;
  let previousTime;
  let width = 0;
  let height = 0;
  let cloud;

  const draw = () => {
   context.clearRect(0, 0, width, height);
   const hitTargets = paintedWords.current;
   hitTargets.length = 0;
   if (!cloud?.length) return;
   const shift = (flow.distance + 10) % cloud.length;
   for (let start = shift - cloud.length; start < width; start += cloud.length) {
    for (const word of cloud.words) {
     const center = start + word.x;
     if (center + word.halfWidth < 0 || center - word.halfWidth > width) continue;
     const phase = flow.elapsed * word.sway + word.phase;
     const x = center + Math.cos(phase) * 2;
     const y = word.y + Math.sin(phase) * 4;
     context.font = word.font;
     context.fillStyle = word.color;
     context.fillText(word.label, x, y, word.width);
     hitTargets.push({label: word.label, x, y, hitWidth: word.halfWidth - 4, hitHeight: word.halfHeight - 3});
    }
   }
   updateCursor(canvas, hitTargets, pointer.current);
  };

  const resize = () => {
   ({width, height} = canvas.getBoundingClientRect());
   if (!width || !height) return;
   const ratio = Math.min(window.devicePixelRatio || 1, 2);
   canvas.width = Math.round(width * ratio);
   canvas.height = Math.round(height * ratio);
   context.setTransform(ratio, 0, 0, ratio, 0, 0);
   context.textAlign = 'center';
   context.textBaseline = 'middle';
   cloud = layoutCloud(context, keywords, width, height, getComputedStyle(canvas).fontFamily);
   draw();
  };

  const animate = time => {
   if (previousTime !== undefined) {
    const seconds = Math.min(time - previousTime, 50) / 1000;
    const baseSpeed = width < 560 ? 49 : 67;
    const targetScale = flow.hovered ? .36 : 1;
    const easing = 1 - Math.exp(-4.5 * seconds);
    flow.speedScale += (targetScale - flow.speedScale) * easing;
    flow.distance += baseSpeed * flow.speedScale * seconds;
    flow.elapsed += seconds;
   }
   previousTime = time;
   draw();
   frame = requestAnimationFrame(animate);
  };

  resize();
  const sizeObserver = new ResizeObserver(resize);
  sizeObserver.observe(canvas);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
   if (entry.isIntersecting) {
    if (!frame) frame = requestAnimationFrame(animate);
   } else {
    cancelAnimationFrame(frame);
    frame = 0;
    previousTime = undefined;
   }
  });
  visibilityObserver.observe(canvas);

  return () => {
   cancelAnimationFrame(frame);
   sizeObserver.disconnect();
   visibilityObserver.disconnect();
  };
 }, [keywords]);

 const movePointer = event => {
  if (event.pointerType !== 'mouse') return;
  motion.current.hovered = true;
  pointer.current = pointerPosition(event);
  updateCursor(event.currentTarget, paintedWords.current, pointer.current);
 };

 return <canvas ref={ref} className="keywords-cloud" aria-hidden="true"
  onPointerEnter={movePointer} onPointerMove={movePointer}
  onPointerLeave={event => {
   motion.current.hovered = false;
   pointer.current = null;
   updateCursor(event.currentTarget, paintedWords.current, null);
  }}
  onPointerDown={event => {
   if (event.button === 0) pressedKeyword.current = keywordAt(paintedWords.current, pointerPosition(event))?.label ?? null;
  }}
  onPointerCancel={() => { pressedKeyword.current = undefined; }}
  onClick={event => {
   const keyword = pressedKeyword.current === undefined
    ? keywordAt(paintedWords.current, pointerPosition(event))?.label : pressedKeyword.current;
   pressedKeyword.current = undefined;
   if (keyword) onSelectKeyword(keyword);
  }}/>;
}

export default function Keywords({onSelectKeyword}) {
 const {papers} = useBrowse();
 const keywords = useMemo(() => getKeywords(papers), [papers]);

 return <section id="keywords" className="keywords-section" aria-label="Keywords">
  {keywords.length > 0 ? <>
   <div className="keywords-panel"><KeywordCloud keywords={keywords} onSelectKeyword={onSelectKeyword}/></div>
   <ul className="keywords-list" aria-label="Research keywords">
    {keywords.map(({label}) => <li key={label}>
     <button type="button" tabIndex={-1} onClick={() => onSelectKeyword(label, true)}>{label}</button>
    </li>)}
   </ul>
  </> : <p className="keywords-empty">No keywords available.</p>}
 </section>;
}
