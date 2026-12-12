import React, {useEffect, useId, useRef, useState} from 'react';
import {resourceLabel} from './data.js';
import {AwesomeSearch, ClearFilters, TagFilters, useBrowse} from './Browse';
import Pagination from './Pagination';
import PageTrack from './PageTrack';
import './awesome.css';

const titleOrder = new Intl.Collator('en', {sensitivity: 'base', numeric: true});

function compareTime(a, b, direction) {
 if (!a.time || !b.time) return Number(Boolean(b.time)) - Number(Boolean(a.time));
 return direction * a.time.localeCompare(b.time);
}

const sortOptions = {
 title: {label: 'A–Z', compare: (a, b) => titleOrder.compare(a.title, b.title)},
 newest: {label: 'Newest first', compare: (a, b) => compareTime(a, b, -1)},
 oldest: {label: 'Oldest first', compare: (a, b) => compareTime(a, b, 1)}
};
const sortOrder = Object.keys(sortOptions);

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
   Access
  </a>;
 }

 return <>
  <button ref={button} type="button" className="awesome-access" popoverTarget={menuId} aria-label={accessibleLabel}>
   Access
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
  <div className="awesome-card-panel">
   <figure className="awesome-preview">
    {entry.image && <img src={`${import.meta.env.BASE_URL}${entry.image}`} alt="" loading="lazy" draggable={false}/>}
    <figcaption>{entry.description}</figcaption>
   </figure>
   <div className="awesome-card-body">
    <h3>{entry.title}</h3>
    <ul className="awesome-tags" aria-label="Tags">
     {entry.tags.map(tag => <li key={tag}>{tag}</li>)}
    </ul>
   </div>
  </div>
  <div className="awesome-card-actions">
   <Access title={entry.title} links={entry.links}/>
  </div>
 </article>;
}

export default function Awesome({mobile = false}) {
 const {entries, filters, sort, setSort} = useBrowse();
 const currentSort = sortOptions[sort];
 const nextSort = sortOrder[(sortOrder.indexOf(sort) + 1) % sortOrder.length];
 const [page, setPage] = useState(1);
 const [desktopPageSize, setDesktopPageSize] = useState(6);
 const gridRef = useRef(null);
 const words = filters.query.toLowerCase().trim().split(/\s+/).filter(Boolean);
 const selectedTags = [...filters.requiredTags, ...filters.anyTags];
 const results = entries.filter(entry => {
  if (filters.topics.length && !filters.topics.includes(entry.topic)) return false;
  if (!filters.requiredTags.every(tag => entry.tags.includes(tag))) return false;
  if (selectedTags.length && !entry.tags.some(tag => selectedTags.includes(tag))) return false;
  const text = [entry.title, entry.description, ...entry.tags].join(' ').toLowerCase();
  return words.every(word => text.includes(word));
 }).sort(currentSort.compare);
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
 useEffect(() => setPage(1), [filters, pageSize, sort]);

 const renderPage = n => <div className="awesome-grid" ref={mobile ? undefined : gridRef}>
  {results.slice((n - 1) * pageSize, n * pageSize).map(entry => <AwesomeCard key={entry.id} entry={entry}/>)}
 </div>;

 return <section id="awesome" className="awesome-section" aria-labelledby="awesome-title">
  <div className="awesome-heading">
   <h2 id="awesome-title">Awesome <span>{results.length}</span></h2>
   <div className="awesome-heading-actions">
    <ClearFilters/>
    <button type="button" className="awesome-text-button awesome-sort-button"
     aria-label={`Sort Awesome: ${currentSort.label}`} aria-description={`Next order: ${sortOptions[nextSort].label}.`}
     onClick={() => setSort(nextSort)}>{currentSort.label}</button>
   </div>
   <AwesomeSearch/>
   <div className="section-actions">
    <Pagination page={currentPage} total={results.length} pageSize={pageSize} onChange={setPage} label="Awesome"/>
   </div>
  </div>
  <TagFilters/>
  {hasResults && (mobile
   ? <PageTrack key={sort + JSON.stringify(filters)} page={currentPage} pages={pages} onChange={setPage} renderPage={renderPage}/>
   : renderPage(currentPage))}
  {!hasResults && <p className="awesome-empty" role="status">No matching resources. Try a different search or clear the filters.</p>}
 </section>;
}
