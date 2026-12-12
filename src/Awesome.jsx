import React, {useEffect, useRef, useState} from 'react';
import {AwesomeSearch, ClearFilters, keywordSearchPrefix, TagFilters, useBrowse} from './Browse';
import Pagination from './Pagination';
import PageTrack from './PageTrack';
import ResourceAccess from './ResourceAccess';
import {DomainFilters, SearchOptions, VenueYearFilters} from './WorkFilters';
import './awesome.css';

const titleOrder = new Intl.Collator('en', {sensitivity: 'base', numeric: true});

function compareYear(a, b, direction) {
 if (!a.year || !b.year) return Number(Boolean(b.year)) - Number(Boolean(a.year));
 return direction * a.year.localeCompare(b.year);
}

const sortOptions = {
 title: {label: 'A–Z', compare: (a, b) => titleOrder.compare(a.title, b.title)},
 newest: {label: 'Newest first', compare: (a, b) => compareYear(a, b, -1)},
 oldest: {label: 'Oldest first', compare: (a, b) => compareYear(a, b, 1)}
};
const sortOrder = Object.keys(sortOptions);

function searchFields(entry, scope) {
 if (scope === 'title') return [entry.title];
 if (scope === 'keywords') return entry.keywords ?? [];
 const fields = [entry.title, entry.description, ...entry.tags];
 if (scope === 'full') fields.push(entry.authors, entry.abstract, ...(entry.keywords ?? []));
 return fields;
}

function AwesomeCard({entry, onPreviewImage}) {
 const image = entry.image ? `${import.meta.env.BASE_URL}${entry.image}` : '';
 return <article className="awesome-card">
  <figure className="awesome-preview">
   {image && <img src={image} alt="" loading="lazy" draggable={false}/>}
   {entry.tags.length > 0 && <ul className="awesome-tags" aria-label="Tags">
    {entry.tags.map(tag => <li key={tag}>{tag}</li>)}
   </ul>}
   {image && <button type="button" className="awesome-image-expand" aria-label={`Enlarge image for ${entry.title}`}
    aria-haspopup="dialog" onClick={() => onPreviewImage({src: image, title: entry.title})}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
     strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
     <path d="M5 19 19 5M12 5h7v7M5 12v7h7"/>
    </svg>
   </button>}
   {entry.description && <figcaption>{entry.description}</figcaption>}
  </figure>
  <div className="awesome-card-body">
   <h3>{entry.title}</h3>
  </div>
  <ResourceAccess title={entry.title} links={entry.links} className="awesome-card-trigger" label={`Access ${entry.title}`}/>
 </article>;
}

function ImagePreview({image, onClose}) {
 const dialog = useRef(null);

 useEffect(() => {
  if (image && !dialog.current.open) dialog.current.showModal();
 }, [image]);

 return <dialog ref={dialog} className="awesome-image-dialog" aria-label="Image preview" onClose={onClose}
  onClick={event => {
   if (event.target === event.currentTarget) event.currentTarget.close();
  }}>
  {image && <img src={image.src} alt={`Preview of ${image.title}`}/>}
  <button type="button" className="awesome-image-close" aria-label="Close image preview"
   onClick={() => dialog.current.close()}>
   <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
    <path d="m6 6 12 12M6 18 18 6"/>
   </svg>
  </button>
 </dialog>;
}

export default function Awesome({mobile = false}) {
 const {entries, filters, searchOptions, sort, setSort} = useBrowse();
 const currentSort = sortOptions[sort];
 const nextSort = sortOrder[(sortOrder.indexOf(sort) + 1) % sortOrder.length];
 const [page, setPage] = useState(1);
 const [desktopPageSize, setDesktopPageSize] = useState(6);
 const [previewImage, setPreviewImage] = useState(null);
 const gridRef = useRef(null);
 const input = filters.query.toLowerCase().trim();
 const hasKeywordPrefix = input.startsWith(keywordSearchPrefix);
 const query = (hasKeywordPrefix ? input.slice(keywordSearchPrefix.length) : input).trim().replace(/\s+/g, ' ');
 const scope = hasKeywordPrefix ? 'keywords' : searchOptions.scope;
 const match = hasKeywordPrefix ? 'phrase' : searchOptions.match;
 const words = query.split(' ');
 const selectedTags = [...filters.requiredTags, ...filters.anyTags];
 const results = entries.filter(entry => {
  if (filters.domains.length && !filters.domains.includes(entry.domain)) return false;
  if (filters.venues.length && !filters.venues.includes(entry.venueAbbreviation)) return false;
  if ((filters.yearFrom || filters.yearTo) && !entry.year) return false;
  if (filters.yearFrom && entry.year < filters.yearFrom) return false;
  if (filters.yearTo && entry.year > filters.yearTo) return false;
  if (!filters.requiredTags.every(tag => entry.tags.includes(tag))) return false;
  if (selectedTags.length && !entry.tags.some(tag => selectedTags.includes(tag))) return false;
  if (!query) return true;
  const fields = searchFields(entry, scope);
  if (match === 'phrase') {
   return fields.some(field => field?.toLowerCase().replace(/\s+/g, ' ').includes(query));
  }
  const text = fields.join(' ').toLowerCase();
  if (match === 'any') return words.some(word => text.includes(word));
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
 useEffect(() => setPage(1), [filters, pageSize, scope, match, sort]);

 const renderPage = n => <div className="awesome-grid" ref={mobile ? undefined : gridRef}>
  {results.slice((n - 1) * pageSize, n * pageSize).map(entry => <AwesomeCard key={entry.id} entry={entry} onPreviewImage={setPreviewImage}/>)}
 </div>;

 return <div id="awesome" className="awesome-section">
  <div className="awesome-heading">
   <DomainFilters/>
   <div className="awesome-heading-actions">
    <VenueYearFilters/>
    <ClearFilters/>
    <div className="awesome-sort-controls">
     <button type="button" className="awesome-text-button awesome-sort-button"
      aria-label={`Sort Work sharing: ${currentSort.label}`} aria-description={`Next order: ${sortOptions[nextSort].label}.`}
      onClick={() => setSort(nextSort)}>{currentSort.label}</button>
     <SearchOptions/>
     <p className="awesome-result-count" role="status">{results.length} {results.length === 1 ? 'resource' : 'resources'}</p>
    </div>
   </div>
   <div className="awesome-heading-search">
    <AwesomeSearch/>
    <div className="section-actions">
     <Pagination page={currentPage} total={results.length} pageSize={pageSize} onChange={setPage} label="Work sharing"/>
    </div>
   </div>
  </div>
  <TagFilters/>
  {hasResults && (mobile
   ? <PageTrack key={sort + JSON.stringify([filters, scope, match])} page={currentPage} pages={pages} onChange={setPage} renderPage={renderPage}/>
   : renderPage(currentPage))}
  {!hasResults && <p className="awesome-empty" role="status">No matching resources. Try a different search or clear the filters.</p>}
  <ImagePreview image={previewImage} onClose={() => setPreviewImage(null)}/>
 </div>;
}
