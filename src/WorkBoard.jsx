import React, {useEffect, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {useBrowse} from './Browse';
import ResourceAccess from './ResourceAccess';
import './work-board.css';

// Lead with different tasks. Unlisted work keeps the order of the research database.
const areas = [
 {id: 'graphics', name: 'Computer Graphics', domains: ['Computer Graphics'], featured: {
  StrokeFusion: 'Vector sketches', EmoStyle: 'Image stylization', HoLa: 'CAD generation',
  'EnvSocial-Diff': 'Crowd simulation', Graph2Plan: 'Floor plans', TwinTex: 'Building textures',
  LGTM: 'Text to motion', 'Point-StyleGAN': 'Point cloud synthesis', AiS: 'Style transfer', TreePartNet: '3D tree modeling'
 }},
 {id: 'vision', name: 'Computer Vision', domains: ['Computer Vision'], featured: {
  KeyVT: '3D question answering', SynMVCrowd: 'Crowd counting', 'PointLLM-R': 'Point cloud reasoning',
  OBBSeg: 'Lesion segmentation', 'FRI-Net': 'Floor plan recovery', EmoGen: 'Image generation',
  VTR: '3D reconstruction', UrbanBIS: 'Building segmentation', 'MVOT-Track': 'Crowd tracking', EmoStory: 'Story generation'
 }},
 {id: 'hci', name: 'HCI & Visualization', domains: ['Human Computer Interaction', 'Visualization'], featured: {
  Iconix: 'Icon generation', 'Creative Blends': 'Visual metaphors', 'Sticky Links': 'Graph visualization', Winglets: 'Scatterplots'
 }},
 {id: 'others', name: 'Others', domains: [], featured: {
  ScanBot: 'Indoor 3D scanning', SemPA: 'Sentence embeddings', TALOR: 'Test-time adaptation', 'TAP-Net++': 'Robotic packing'
 }}
];

function areaFor(paper) {
 return areas.find(area => area.domains.includes(paper.domain)) ?? areas.at(-1);
}

function areaPapers(entries, area) {
 const order = Object.keys(area.featured);
 const rank = paper => Object.hasOwn(area.featured, paper.abbreviation) ? order.indexOf(paper.abbreviation) : order.length;
 return entries.filter(paper => areaFor(paper) === area).sort((a, b) => rank(a) - rank(b));
}

function matches(paper, words) {
 const area = areaFor(paper);
 const text = [paper.title, paper.abbreviation, paper.authors, paper.description, paper.venue,
  paper.domain, area.name, area.featured[paper.abbreviation], ...paper.keywords].join(' ').toLowerCase();
 return words.every(word => text.includes(word));
}

function Thumbnail({paper}) {
 if (!paper.image) return null;
 const original = import.meta.env.BASE_URL + paper.image;
 const thumbnail = import.meta.env.BASE_URL + 'data/thumbnails/' + encodeURIComponent(paper.id) + '.webp';
 return <img src={thumbnail} alt="" loading="lazy" draggable="false" onError={event => {
  if (event.target.getAttribute('src') !== original) event.target.src = original;
 }}/>;
}

function PaperPreview({paper, anchor}) {
 const ref = useRef(null);
 useLayoutEffect(() => {
  const rect = anchor.getBoundingClientRect();
  const panel = ref.current;
  const {offsetWidth: width, offsetHeight: height} = panel;
  const right = rect.right + 12;
  const left = right + width <= innerWidth - 12 ? right : rect.left - width - 12;
  panel.style.left = Math.max(12, left) + 'px';
  panel.style.top = Math.max(12, Math.min(rect.top + (rect.height - height) / 2, innerHeight - height - 12)) + 'px';
 }, [anchor, paper]);

 return createPortal(<aside className="board-preview" ref={ref} role="tooltip" id="work-preview">
  <Thumbnail paper={paper}/>
  <div>{paper.description} · {paper.domain}</div>
  <strong>{paper.title}</strong>
  <p>{paper.authors}</p>
  {paper.abstract && <p className="board-abstract">{paper.abstract}</p>}
  <div>Click the card to open {paper.links.some(link => link.type === 'code') ? 'code' : 'the dataset'} ↗</div>
 </aside>, document.body);
}

function WorkTile({paper, preview, dismiss, detailed}) {
 const codes = paper.links.filter(link => link.type === 'code');
 const datasets = paper.links.filter(link => link.type === 'dataset');
 const primary = codes.length ? codes : datasets;
 const name = paper.abbreviation;
 const topic = areaFor(paper).featured[name] ?? paper.keywords.find(keyword => keyword.toLowerCase() !== name.toLowerCase());
 const label = name || (topic && topic[0].toUpperCase() + topic.slice(1)) || paper.title;
 const title = name && paper.title.startsWith(name + ': ') ? paper.title.slice(name.length + 2) : paper.title;
 const action = codes.length ? 'Open code' : 'Open dataset';

 return <article className="board-tile"
  onPointerEnter={event => {
   if (event.pointerType === 'mouse') preview(paper, event.currentTarget);
  }}
  onPointerLeave={dismiss} onPointerDown={dismiss}
  onFocus={event => {
   if (event.target.matches(':focus-visible')) preview(paper, event.currentTarget, 0);
  }}
  onBlur={dismiss}>
  <ResourceAccess title={paper.title} links={primary} className="board-link" label={action + ' for ' + paper.title}>
   <Thumbnail paper={paper}/>
   <span className="board-caption">
    <strong>{label}</strong>
    <span>{detailed ? title : (name && topic) || paper.description}</span>
    {detailed && <small>{paper.description} · {codes.length ? 'Code' : 'Dataset'} ↗</small>}
   </span>
  </ResourceAccess>
  {!!datasets.length && (codes.length ?
   <ResourceAccess title={paper.title} links={datasets} className="board-data" label={'Open dataset for ' + paper.title}>
   <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14a8 3 0 0 0 16 0V5M4 12a8 3 0 0 0 16 0"/>
   </svg>
   Dataset
   </ResourceAccess> : <span className="board-data">Dataset</span>)}
 </article>;
}

function Area({area, papers, expanded, toggle, ...events}) {
 const list = useRef(null);
 const first = useRef(null);
 const detailed = expanded || !area;

 // Keep the same work in view when the number of columns changes.
 const resize = () => {
  const grid = list.current;
  first.current = Array.from(grid.children).find(tile =>
   tile.offsetTop + tile.offsetHeight / 2 >= grid.scrollTop &&
   tile.offsetLeft + tile.offsetWidth / 2 >= grid.scrollLeft);
  toggle();
 };
 useLayoutEffect(() => {
  if (first.current) list.current.scrollTo({
   top: first.current.offsetTop, left: first.current.offsetLeft, behavior: 'instant'
  });
  first.current = null;
 }, [expanded]);

 return <section className={'board-area ' + (area?.id ?? 'results') + (detailed ? ' detailed' : '')}
  aria-label={area?.name ?? 'Search results'}>
  {area && <div className="board-area-heading">
   <h3>{area.name}</h3>
   <span>{papers.length}</span>
   <button type="button" aria-label={(expanded ? 'Restore all areas' : 'Expand ' + area.name)}
    aria-expanded={expanded} onClick={resize}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
     strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
     <path d={expanded ? 'M3 3l7 7M3 10h7V3m11 18-7-7m7 0h-7v7' : 'M10 14l-7 7m0-7v7h7m4-11 7-7m-7 0h7v7'}/>
    </svg>
   </button>
  </div>}
  <div className="board-grid" ref={list}>
   {papers.map(paper => <WorkTile key={paper.id} paper={paper} detailed={detailed} {...events}/>)}
   {!papers.length && <p>No matches. Try a different project, topic or author.</p>}
  </div>
 </section>;
}

export default function WorkBoard() {
 const {entries} = useBrowse();
 const collections = useMemo(() => areas.map(area => ({area, papers: areaPapers(entries, area)})), [entries]);
 const [expanded, setExpanded] = useState(null);
 const [query, setQuery] = useState('');
 const [tip, setTip] = useState(null);
 const timer = useRef(null);
 const board = useRef(null);
 const search = query.trim().toLowerCase();
 const words = search.split(/\s+/);
 const results = search ? entries.filter(paper => matches(paper, words)) : entries;

 const dismiss = () => {
  clearTimeout(timer.current);
  setTip(null);
 };
 const preview = (paper, anchor, delay = 280) => {
  dismiss();
  timer.current = setTimeout(() => setTip({paper, anchor}), delay);
 };
 useEffect(() => {
  const hideTip = () => setTip(null);
  const escape = event => {
   if (event.key === 'Escape') dismiss();
  };
  window.addEventListener('keydown', escape);
  window.addEventListener('scroll', hideTip, true);
  window.addEventListener('resize', dismiss);
  return () => {
   clearTimeout(timer.current);
   window.removeEventListener('keydown', escape);
   window.removeEventListener('scroll', hideTip, true);
   window.removeEventListener('resize', dismiss);
  };
 }, []);

 const toggle = id => {
  dismiss();
  setExpanded(expanded ? null : id);
  if (board.current.getBoundingClientRect().top < 64) board.current.scrollIntoView();
 };

 return <section id="work-1" ref={board} aria-labelledby="board-title" onKeyDown={event => {
  if (event.key !== 'Escape' || event.target.closest('[popover]')) return;
  if (tip) dismiss();
  else if (query) setQuery('');
  else if (expanded) toggle(expanded);
 }}>
  <div className="board-heading">
   <h2 id="board-title">Work Sharing #1</h2>
   <span aria-live="polite">{results.length} {search ? 'of ' + entries.length + ' ' : ''}works</span>
   <label>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
     <circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/>
    </svg>
    <input type="search" placeholder="Search projects, topics or authors" aria-label="Search all works"
     value={query} onChange={event => {dismiss(); setQuery(event.target.value);}}/>
   </label>
  </div>
  <div className={'board-layout' + (search || expanded ? ' focused' : '')}>
   {search ? <Area key={search} papers={results} preview={preview} dismiss={dismiss}/> :
    collections.map(({area, papers}) => <Area key={area.id} area={area} papers={papers}
     expanded={expanded === area.id} toggle={() => toggle(area.id)} preview={preview} dismiss={dismiss}/>)}
  </div>
  {tip && <PaperPreview {...tip}/>}
 </section>;
}
