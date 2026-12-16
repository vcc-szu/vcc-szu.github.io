import React, {useEffect, useMemo, useRef, useState} from 'react';
import {useBrowse} from '../Browse';
import ResourceAccess from '../ResourceAccess';
import {buildMap, compactMap, searchWorks, timeline, trackPath} from './layout.js';
import {exhibits} from './catalog.js';
import './routes.css';

const percent = n => n*100 + '%';
const primary = node => node.paper.links[0];
const accessLabel = node => primary(node).type === 'code' ? 'Open code' : 'Open dataset';
const posters = new Set(['ETNet','EmoGen','ZigZagNet','UrbanBIS']);

function PaperImage({paper}) {
 if (!paper.image) return null;
 return <img key={paper.id} alt="" src={import.meta.env.BASE_URL + 'data/thumbnails/' + encodeURIComponent(paper.id) + '.webp'}
  onError={event => {
   const original = import.meta.env.BASE_URL + paper.image;
   if (event.target.getAttribute('src') !== original) event.target.src = original;
  }}/>;
}

function MapScene({map, highlight, matches, projection, onReady}) {
 const board = useRef(null);
 const hologram = useRef(null);
 const [scene, setScene] = useState(null);
 const [generation, setGeneration] = useState(0);

 useEffect(() => {
  let disposed = false, diorama, projector;
  onReady(false);
  setScene(null);
  // Leave the accessible SVG in place without downloading Three.js if WebGL is off.
  if (!board.current.getContext('webgl2', {alpha: true, antialias: true, powerPreference: 'low-power'})) return;
  const layers = [board.current, hologram.current];
  const release = () => {
   diorama?.destroy();
   projector?.destroy();
   diorama = projector = null;
  };
  const lost = event => {
   event.preventDefault();
   release();
   setScene(null);
   onReady(false);
  };
  const restore = () => setGeneration(previous => previous + 1);
  for (const canvas of layers) {
   canvas.addEventListener('webglcontextlost', lost);
   canvas.addEventListener('webglcontextrestored', restore);
  }
  Promise.all([import('./diorama.js'), import('./hologram.js')]).then(([{createMap}, {createProjector}]) => {
   if (disposed) return;
   diorama = createMap(board.current,map);
   projector = createProjector(hologram.current);
   setScene({diorama, projector});
   onReady(true);
  }).catch(error => {
   // The SVG route network and native paper links remain usable without WebGL.
   release();
   if (!disposed) console.warn('Research routes are using the SVG view.', error);
  });
  return () => {
   disposed = true;
   for (const canvas of layers) {
    canvas.removeEventListener('webglcontextlost', lost);
    canvas.removeEventListener('webglcontextrestored', restore);
   }
   release();
  };
 }, [map, onReady, generation]);

 useEffect(() => scene?.diorama.highlight(highlight,matches), [scene,highlight,matches]);
 const margin = map.compact ? 77 : 96;
 const center = projection && Math.max(margin, Math.min(projection.x, map.width-margin));
 // Place the initial scanner in the gap beside the date, keeping the beam on its station.
 const shift = !map.compact && projection?.name === 'ScanBot' ? -.30 :
  projection ? Math.max(-.36, Math.min(.36, (projection.x-center)/(2*margin))) : 0;
 useEffect(() => scene?.projector.show(projection,shift), [scene,projection,shift]);

 const style = projection && {
  left:percent(projection.x/map.width), top:percent(projection.y/map.height),
  '--room':(projection.y-36)*155/map.height + 'cqh',
  transform:'translate('+percent(-.5-shift)+', -91.67%)'
 };
 return <>
  <canvas ref={board} aria-hidden="true" className="routes-scene"/>
  <canvas ref={hologram} aria-hidden="true" className="routes-hologram" style={style || undefined} hidden={!projection}/>
 </>;
}

function ProjectLinks({node}) {
 const {paper} = node;
 const codes = paper.links.filter(link => link.type === 'code');
 const datasets = paper.links.filter(link => link.type === 'dataset');
 return <div className="route-actions">
  {[codes,datasets].map(links => links.length > 0 && <ResourceAccess key={links[0].type}
   label={(links[0].type === 'code' ? 'Open code' : 'Open dataset') + ' for ' + paper.title}
   title={paper.title} links={links} className="route-action">
   {links[0].type === 'dataset' ? 'Dataset' : links.length > 1 ? 'Code repositories' :
    links[0].url.includes('github.com/') ? 'View on GitHub' : 'View code'}
   <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
    <path d={links.length > 1 ? 'M4 7l6 6 6-6' : 'M4 16 16 4M5 4h11v11'}/>
   </svg>
  </ResourceAccess>)}
 </div>;
}

function Reader({node, close, step, position, count}) {
 if (!node) return <aside className="route-reader empty">
  <strong>No matching works</strong>
  <p>Try another project name, topic or author.</p>
 </aside>;
 const {paper,route,other,name} = node;
 const title = paper.title.startsWith(name + ': ') ? paper.title.slice(name.length+2) : paper.title;
 return <aside className="route-reader" aria-label="Selected work">
  <div className="route-reader-bar">
   <span style={{'--line':route.color}}>{route.name}</span>
   {count > 1 && <div className="route-step">
    <button type="button" onClick={() => step(-1)} aria-label="Previous result">‹</button>
    {position+1} / {count}
    <button type="button" onClick={() => step(1)} aria-label="Next result">›</button>
   </div>}
   <button type="button" className="route-close" onClick={close} aria-label="Close work preview">×</button>
  </div>
  <div className="route-heading" aria-live="polite">
   <h3>{name}</h3>
   <div>{paper.description}</div>
  </div>
  <a className="route-art" href={primary(node).url} target="_blank" rel="noopener noreferrer"
   aria-label={accessLabel(node) + ' for ' + paper.title}>
   <PaperImage paper={paper}/>
  </a>
  <div className="route-citation">
   <h4>{title}</h4>
   <p>{paper.authors.replaceAll(';',',')}</p>
  </div>
  <div className="route-summary">
   {other && <span style={{'--line':other.color}}>Also on {other.name}</span>}
   <p>{paper.abstract}</p>
  </div>
  <ProjectLinks node={node}/>
 </aside>;
}

function Map({map, selected, matches, select, showing, project, slide}) {
 const [ready, setReady] = useState(false);
 const [highlight, setHighlight] = useState(null);
 const timer = useRef(null);
 const root = useRef(null);
 const cancel = () => clearTimeout(timer.current);
 useEffect(() => cancel, [matches]);
 const terminals = useMemo(() => new Set(map.tracks.map(track => track.stops.at(-1))), [map]);
 const xy = n => ({left: percent(n.x/map.width), top:percent(n.y/map.height)});
 const hover = (event,node) => {
  if (event.pointerType !== 'mouse') return;
  cancel();
  timer.current = setTimeout(() => select(node), 130);
 };
 const leave = event => {
  if (event.pointerType !== 'mouse') return;
  cancel();
  timer.current = setTimeout(() => project(false), 200);
 };
 function move(event,node) {
  const {key} = event;
  if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(key)) return;
  event.preventDefault();
  const vertical = key === 'ArrowUp' || key === 'ArrowDown';
  const direction = key === 'ArrowUp' || key === 'ArrowLeft' ? -1 : 1;
  const list = matches ? map.nodes.filter(n => matches.has(n.id)) : map.nodes;
  const line = map.tracks.find(r => r.id === node.route.id);
  const order = line.stops.filter(n => !matches || matches.has(n.id));
  let next = order[order.indexOf(node)+direction];
  if (vertical || !next) {
   const index = list.indexOf(node);
   const choices = list.filter(n => (n.y-node.y)*direction > 15);
   const cost = n => Math.abs(n.x-node.x) + 1.5*Math.abs(n.y-node.y);
   next = (vertical && choices.sort((a,b) => cost(a)-cost(b))[0]) || list[(index+direction+list.length)%list.length];
  }
  if (next) root.current.querySelector('[data-stop="'+next.id+'"]').focus({preventScroll:!map.compact});
 }
 const routeEvents = id => ({
  onPointerEnter: e => {if (e.pointerType === 'mouse') setHighlight(id);},
  onPointerLeave: () => setHighlight(null)
 });
 const visit = n => ({
  href: primary(n).url, target: '_blank', rel: 'noopener noreferrer',
  onPointerEnter: e => hover(e,n),
  onPointerLeave: leave,
  onClick: e => {
   if (e.detail && (slide || e.nativeEvent.pointerType === 'touch') && (n !== selected || !showing)) e.preventDefault();
   select(n);
  }
 });
 const showSelected = showing && (!highlight || selected?.route.id === highlight || selected?.other?.id === highlight);
 return <div ref={root} className={'routes-map' + (ready ? ' rendered' : '')}
  style={{'--artboard':map.width+' / '+map.height}} onPointerLeave={() => setHighlight(null)}>
  <MapScene map={map} highlight={highlight} matches={matches} projection={showSelected ? selected : null} onReady={setReady}/>
  {!map.compact && <div className="route-years">
   {timeline.map(([start,end,from,to]) => <span key={from}
    style={{left:percent(start/map.width),width:percent((end-start)/map.width)}}>
    {from}{Math.min(to,map.latest)>from ? '–'+Math.min(to,map.latest) : ''}
   </span>)}
  </div>}
  <svg viewBox={'0 0 '+map.width+' '+map.height} preserveAspectRatio="none" aria-hidden="true" className="routes-tracks">
   {map.tracks.map(track => <g key={track.id} stroke={track.color} fill="none" {...routeEvents(track.id)}>
    {track.paths.map((points,i) => <path key={i} d={trackPath(points)}/>)}
   </g>)}
  </svg>
  {ready && !map.compact && exhibits.map(exhibit => {
   const n = map.nodes.find(node => node.name === exhibit.station);
   if (!n || matches && !matches.has(n.id)) return null;
   return <a key={n.id} className="route-exhibit" tabIndex={-1} aria-hidden="true"
    style={{...xy(exhibit),width:percent(exhibit.size*85/map.width),height:percent(exhibit.size*63/map.height)}}
    {...visit(n)}/>;
  })}
  {map.tracks.map(track => <div key={track.id} className="route-name"
   data-dimmed={!!(highlight && highlight !== track.id || matches && !track.stops.some(n => matches.has(n.id)))}
   style={{top:percent(track.y/map.height),'--line':track.color}} {...routeEvents(track.id)}>
   {track.name}
   {map.compact && <span>{track.stops.length} works</span>}
  </div>)}
  {map.compact && map.tracks.map(track => {
   const featured = track.stops.find(n => n === selected) ?? track.stops.find(n => n.paper.abbreviation);
   return featured && <button className="route-feature" key={track.id} type="button"
    style={{top:percent(track.y/map.height),'--line':track.color}}
    disabled={matches && !matches.has(featured.id)} onClick={() => select(featured)}>{featured.name}</button>;
  })}
  {map.nodes.map(n => {
   const active = selected?.id === n.id;
   const dimmed = matches ? !matches.has(n.id) : !!highlight && n.route.id !== highlight && n.other?.id !== highlight;
   return <a key={n.id} className="route-stop" data-stop={n.id} data-active={active} data-dimmed={dimmed}
    data-terminal={terminals.has(n) || undefined}
    data-edge={n.x > map.width-90 || undefined} data-bottom={n.y > map.height-50 || undefined}
    style={{...xy(n),'--line':n.route.color,'--second':n.other?.color}}
    {...visit(n)} aria-label={n.paper.title+', '+n.paper.description+'. '+accessLabel(n)}
    tabIndex={active ? 0 : -1}
    onFocus={e => {if (e.target.matches(':focus-visible')) {cancel(); select(n);}}}
    onKeyDown={e => move(e,n)}>
    <span className="route-dot"/>
    {!map.compact && posters.has(n.name) && <span className="route-poster"><PaperImage paper={n.paper}/></span>}
    {(n.label || active || (matches && !dimmed && matches.size <= 5)) && <span className={'route-tag' + (n.label < 0 ? ' above' : '') + (!n.label ? ' floating' : '')}>
     {n.name}
    </span>}
   </a>;
  })}
 </div>;
}

export default function ResearchRoutes() {
 const {entries} = useBrowse();
 const base = useMemo(() => buildMap(entries), [entries]);
 const section = useRef(null);
 const [smallWidth,setSmallWidth] = useState(null);
 const [query,setQuery] = useState('');
 const [id,setId] = useState(() => base.nodes.find(n => n.name === 'ScanBot')?.id);
 const [showing,project] = useState(true);
 const [touched,setTouched] = useState(false);
 useEffect(() => {
  const observer = new ResizeObserver(([entry]) => {
   const w = Math.floor(entry.contentRect.width);
   setSmallWidth(w < 660 && w > 0 ? w : null);
  });
  observer.observe(section.current);
  return () => observer.disconnect();
 }, []);
 const map = useMemo(() => smallWidth ? compactMap(base,smallWidth) : base,[base,smallWidth]);
 const results = useMemo(() => query.trim() ? searchWorks(map.nodes,query) : map.nodes,[query,map]);
 const matches = useMemo(() => query.trim() ? new Set(results.map(n => n.id)) : null,[query,results]);
 const current = results.find(n => n.id === id) ?? results[0];
 const select = node => {
  setId(node.id);
  project(true);
  setTouched(true);
 };
 const step = direction => {
  if (results.length) select(results[(results.indexOf(current)+direction+results.length)%results.length]);
 };
 const close = () => {
  setTouched(false);
  project(false);
 };
 const search = text => {
  setQuery(text);
  setTouched(!!text);
  project(!!text);
 };
 return <section id="work-2" ref={section} className="research-routes" aria-labelledby="routes-title"
  onKeyDown={e => {
   if (e.key !== 'Escape' || e.nativeEvent.isComposing) return;
   if ('popover' in HTMLElement.prototype && e.currentTarget.querySelector(':popover-open')) return;
   search('');
   close();
  }}>
  <div className="routes-heading">
   <h2 id="routes-title">Work Sharing #2</h2>
   <span aria-live="polite">{matches ? results.length + ' of ' : ''}{entries.length} works
    <span> · {map.tracks.length} research routes</span>
   </span>
   <label>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
     <circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/>
    </svg>
    <input type="search" placeholder="Search projects, topics or authors" aria-label="Search research routes"
     value={query} onChange={event => search(event.target.value)}
     onKeyDown={event => {
      if (event.nativeEvent.isComposing) return;
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
       event.preventDefault();
       step(event.key === 'ArrowDown' ? 1 : -1);
      }
      if (event.key === 'Enter' && current && query.trim()) {
       section.current.querySelector('.route-art')?.click();
      }
     }}/>
   </label>
  </div>
  <div className="routes-layout" data-compact={map.compact} data-selected={touched}>
   <Map map={map} selected={current} matches={matches} select={select} showing={showing && (!map.compact || touched)}
    project={project} slide={map.compact}/>
   <Reader node={current} step={step} count={matches && results.length} position={results.indexOf(current)} close={close}/>
   <div className="route-legend">
    <span>{map.compact ? 'Tap a station to preview a work.' : 'Hover to preview a work. Click to open code or data.'}</span>
    <span><i className="route-interchange"/>Shared topic</span>
    <span><svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
     <path d="M3 15V1h11l-2 4 2 4H4v6Z" fill="#9a0044"/>
    </svg>Latest work on a route</span>
   </div>
  </div>
 </section>;
}
