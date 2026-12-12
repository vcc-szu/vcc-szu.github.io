import React, {useLayoutEffect, useMemo, useRef, useState} from 'react';
import {useBrowse} from './Browse';
import ResourceAccess from './ResourceAccess';
import {shortcutAreas} from './shortcut-data';
import './shortcut.css';

const ringUrl = `${import.meta.env.BASE_URL}assets/vcc-ring.svg`;
const capsuleDensities = [1.28, 1.2, 1.12, 1.06, 1, .94, .88, .82, .76];
const abbreviationOrder = new Intl.Collator('en', {sensitivity: 'base'});
const titleListOrder = (a, b) => abbreviationOrder.compare(a.venueAbbreviation, b.venueAbbreviation) ||
 b.year.localeCompare(a.year);

function PaperCard({paper}) {
 const card = useRef(null);
 const excerptSpace = useRef(null);
 const excerpt = useRef(null);

 useLayoutEffect(() => {
  card.current.scrollTop = 0;
  if (!paper?.abstract) return;
  const space = excerptSpace.current;
  const text = excerpt.current;
  const fit = () => {
   const lineHeight = parseFloat(getComputedStyle(text).lineHeight);
   const lines = Math.floor(space.getBoundingClientRect().height / lineHeight);
   text.style.setProperty('--excerpt-lines', Math.max(1, lines));
   text.style.visibility = lines > 0 ? 'visible' : 'hidden';
  };
  fit();
  const observer = new ResizeObserver(fit);
  observer.observe(space);
  return () => observer.disconnect();
 }, [paper]);

 return <article ref={card} className="shortcut-information" aria-label={paper?.title ?? 'Paper information'} aria-live="polite">
  {paper && <>
   <h3>{paper.title}</h3>
   <p className="shortcut-paper-venue">{paper.venue || '—'}</p>
   {paper.year && <p className="shortcut-paper-time"><time dateTime={paper.year}>{paper.year}</time></p>}
   <p className="shortcut-paper-authors">{paper.authors || '—'}</p>
   {paper.abstract && <div className="shortcut-paper-excerpt" ref={excerptSpace}>
    <p ref={excerpt}>{paper.abstract}</p>
   </div>}
  </>}
 </article>;
}

export default function Shortcut() {
 const {papers} = useBrowse();
 const [areaIndex, setAreaIndex] = useState(0);
 const [viewAll, setViewAll] = useState(false);
 const [preview, setPreview] = useState(null);
 const [keyboardRingFocus, setKeyboardRingFocus] = useState(false);
 const buttons = useRef([]);
 const projectList = useRef(null);
 const focusTitleList = useRef(false);
 const area = shortcutAreas[areaIndex];
 const projects = useMemo(() => papers.filter(paper => paper.domain === (area.domain ?? area.label)), [papers, area]);
 const showCapsules = (area.id === 'cg' || area.id === 'cv') && !viewAll;
 const visibleProjects = useMemo(() => showCapsules
  ? projects.filter(paper => paper.abbreviation)
   .sort((a, b) => abbreviationOrder.compare(a.abbreviation, b.abbreviation))
  : [...projects].sort(titleListOrder), [projects, showCapsules]);
 const paper = preview?.areaId === area.id ? preview.paper : visibleProjects[0];

 useLayoutEffect(() => {
  if (focusTitleList.current) {
   focusTitleList.current = false;
   projectList.current.querySelector('a')?.focus({preventScroll: true});
  }
  if (!showCapsules) return;
  const list = projectList.current;
  const fit = () => {
   for (const density of capsuleDensities) {
    list.style.setProperty('--capsule-density', density);
    if (list.scrollHeight <= list.clientHeight) break;
   }
  };
  fit();
  const observer = new ResizeObserver(fit);
  observer.observe(list, {box: 'border-box'});
  return () => observer.disconnect();
 }, [showCapsules, visibleProjects]);

 const selectArea = index => {
  if (index === areaIndex && !viewAll) return;
  setAreaIndex(index);
  setViewAll(false);
  setPreview(null);
 };

 const openTitleList = event => {
  focusTitleList.current = event.detail === 0;
  setViewAll(true);
 };

 const handleKeyDown = (event, index) => {
  let next = index;
  switch (event.key) {
   case 'ArrowRight':
   case 'ArrowDown':
    next = (index + 1) % shortcutAreas.length;
    break;
   case 'ArrowLeft':
   case 'ArrowUp':
    next = (index + shortcutAreas.length - 1) % shortcutAreas.length;
    break;
   case ' ':
   case 'Enter':
    break;
   default:
    return;
  }
  event.preventDefault();
  selectArea(next);
  buttons.current[next].focus();
  setKeyboardRingFocus(true);
 };

 return <div id="shortcut">
  <div className="shortcut-layout">
   <div className="shortcut-ring">
    <img src={ringUrl} width="960" height="960" alt="" draggable={false}/>
    <svg className="shortcut-ring-controls" viewBox="93 2 960 960" role="radiogroup" aria-label="VCC research areas"
     data-keyboard-focus={keyboardRingFocus}
     onFocus={event => setKeyboardRingFocus(event.target.matches(':focus-visible'))}
     onBlur={() => setKeyboardRingFocus(false)}
     onPointerDown={() => setKeyboardRingFocus(false)}>
     {shortcutAreas.map(({id, label}, index) => (
      <g key={id} ref={node => { buttons.current[index] = node; }} className="shortcut-petal"
       role="radio" aria-label={label} aria-checked={areaIndex === index} tabIndex={areaIndex === index ? 0 : -1}
       onClick={() => selectArea(index)} onKeyDown={event => handleKeyDown(event, index)}>
       <use href={`${ringUrl}#petal-${id}`}/>
      </g>
     ))}
     <use href={`${ringUrl}#labels`} aria-hidden="true"/>
    </svg>
   </div>
   <div className="shortcut-projects">
    <ul key={`${area.id}-${showCapsules}`} className={showCapsules ? 'shortcut-capsules' : 'shortcut-title-list'}
     ref={projectList} role="list" aria-label={area.label}>
     {visibleProjects.map(item => {
      const show = () => setPreview({areaId: area.id, paper: item});
      return <li key={item.id}>
       <ResourceAccess title={item.title} links={item.links} className="shortcut-project-link"
        label={showCapsules ? `${item.abbreviation} · ${item.title}` : undefined} onPreview={show}>
        {showCapsules ? item.abbreviation : <>
         {item.description && <><span className="shortcut-list-venue">{item.description}</span>{' '}</>}
         {item.title}
        </>}
       </ResourceAccess>
      </li>;
     })}
     {showCapsules && projects.length > 0 && <li>
      <button type="button" className="shortcut-view-all" onClick={openTitleList}>View All</button>
     </li>}
    </ul>
   </div>
   <div className="shortcut-card-column"><PaperCard paper={paper}/></div>
  </div>
 </div>;
}
