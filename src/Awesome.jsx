import React, {useEffect, useId, useRef, useState} from 'react';
import {resourceLabel} from './data.js';
import {Filters, useBrowse} from './Browse';
import FilterPopover from './FilterPopover';
import Pagination from './Pagination';
import PageTrack from './PageTrack';
import './awesome.css';

function Access({title, links}) {
 const menuId = useId();
 const button = useRef(null);
 const menu = useRef(null);
 const accessibleLabel = `Access ${title}`;

 useEffect(() => {
  const panel = menu.current;
  if (!panel) return;

  const position = () => {
   const anchor = button.current.getBoundingClientRect();
   const gap = 8;
   const width = Math.min(232, window.innerWidth - 2 * gap);
   const left = Math.max(gap, Math.min(anchor.left, window.innerWidth - width - gap));
   const above = anchor.top >= 112 || anchor.top >= window.innerHeight - anchor.bottom;
   const space = above ? anchor.top : window.innerHeight - anchor.bottom;
   panel.style.width = `${width}px`;
   panel.style.left = `${left}px`;
   panel.style.top = above ? 'auto' : `${anchor.bottom + gap}px`;
   panel.style.bottom = above ? `${window.innerHeight - anchor.top + gap}px` : 'auto';
   panel.style.maxHeight = `${Math.max(0, space - 2 * gap)}px`;
  };
  const stopPositioning = () => {
   window.removeEventListener('resize', position);
   window.removeEventListener('scroll', position, true);
  };
  const onToggle = event => {
   if (event.newState === 'open') {
    position();
    window.addEventListener('resize', position);
    window.addEventListener('scroll', position, {capture: true, passive: true});
   } else {
    stopPositioning();
   }
  };
  panel.addEventListener('beforetoggle', onToggle);
  return () => {
   stopPositioning();
   panel.removeEventListener('beforetoggle', onToggle);
  };
 }, []);

 if (links.length === 1) {
  return <a className="awesome-access" href={links[0].url} target="_blank" rel="noopener noreferrer" aria-label={accessibleLabel}>
   Access <span aria-hidden="true">↗</span>
  </a>;
 }

 return <>
  <button ref={button} type="button" className="awesome-access" popoverTarget={menuId} aria-label={accessibleLabel}>
   Access <span aria-hidden="true">▴</span>
  </button>
  <div ref={menu} id={menuId} popover="auto" className="awesome-access-options" aria-label={accessibleLabel}
   onPointerDown={event => event.stopPropagation()}>
   <ul>
    {links.map(link => <li key={link.url}>
     <a href={link.url} target="_blank" rel="noopener noreferrer" onClick={() => menu.current.hidePopover()}>
      {resourceLabel(link)} <span aria-hidden="true">↗</span>
     </a>
    </li>)}
   </ul>
  </div>
 </>;
}

function AwesomeCard({entry}) {
 return <article className="awesome-card">
  <figure className="awesome-preview">
   {entry.image && <img src={`${import.meta.env.BASE_URL}${entry.image}`} alt="" loading="lazy" draggable={false}/>}
   <figcaption>{entry.description}</figcaption>
  </figure>
  <div className="awesome-card-body">
   <h3>{entry.title}</h3>
   <div className="awesome-card-footer">
    <ul className="awesome-tags" aria-label="Tags">
     {entry.tags.map(tag => <li key={tag}>{tag}</li>)}
    </ul>
    <Access title={entry.title} links={entry.links}/>
   </div>
  </div>
 </article>;
}

export default function Awesome({mobile = false}) {
 const {entries, filters} = useBrowse();
 const [page, setPage] = useState(1);
 const [desktopPageSize, setDesktopPageSize] = useState(6);
 const gridRef = useRef(null);
 const words = filters.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
 const results = entries.filter(entry => {
  if (filters.tags.length && !entry.tags.some(tag => filters.tags.includes(tag))) return false;
  const text = [entry.title, entry.description, ...entry.tags].join(' ').toLowerCase();
  return words.every(word => text.includes(word));
 });
 const hasResults = results.length > 0;
 const pageSize = mobile ? 4 : desktopPageSize;
 const pages = Math.max(1, Math.ceil(results.length / pageSize));
 const currentPage = Math.min(page, pages);

 useEffect(() => {
  const grid = gridRef.current;
  if (!grid) return;
  const measure = () => {
   const columns = getComputedStyle(grid).gridTemplateColumns.split(/\s+/).filter(Boolean).length;
   const size = Math.max(1, columns) * 2;
   setDesktopPageSize(size);
  };
  const observer = new ResizeObserver(measure);
  observer.observe(grid);
  measure();
  return () => observer.disconnect();
 }, [mobile, hasResults]);
 useEffect(() => setPage(1), [filters, pageSize]);

 const renderPage = n => <div className="awesome-grid" ref={mobile ? undefined : gridRef}>
  {results.slice((n - 1) * pageSize, n * pageSize).map(entry => <AwesomeCard key={entry.id} entry={entry}/>)}
 </div>;

 return <section id="awesome" className="awesome-section" aria-labelledby="awesome-title">
  <div className="awesome-heading">
   <h2 id="awesome-title">Awesome <span>{results.length}</span></h2>
   <div className="section-actions">
    <FilterPopover className="awesome-filter-popover">
     <summary>Search &amp; Filter{(words.length > 0 || filters.tags.length > 0) && ' ●'}</summary>
     <Filters/>
    </FilterPopover>
    <Pagination page={currentPage} total={results.length} pageSize={pageSize} onChange={setPage} label="Awesome"/>
   </div>
  </div>
  {hasResults && (mobile
   ? <PageTrack key={JSON.stringify(filters)} page={currentPage} pages={pages} onChange={setPage} renderPage={renderPage}/>
   : renderPage(currentPage))}
  {!hasResults && <p className="awesome-empty" role="status">No matching resources. Try a different search or clear the filters.</p>}
 </section>;
}
