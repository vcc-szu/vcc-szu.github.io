import React, {useId, useMemo, useRef} from 'react';
import {useBrowse} from './Browse';
import {shortcutAreas} from './shortcut-data';
import {usePopoverPosition} from './usePopoverPosition';

const alphabetical = new Intl.Collator('en', {sensitivity: 'base'}).compare;
const searchOptionGroups = [
 {field: 'scope', label: 'Search in', choices: [
  ['card', 'Title, venue, year & tags'],
  ['title', 'Title only'],
  ['full', 'Include authors, abstract & keywords'],
  ['keywords', 'Only keywords']
 ]},
 {field: 'match', label: 'Match', choices: [
  ['all', 'All keywords'],
  ['any', 'Any keyword'],
  ['phrase', 'Exact phrase']
 ]}
];

function positionFilterPanel(anchor, panel) {
 const gap = 8;
 const width = Math.min(308, window.innerWidth - 2 * gap);
 const above = anchor.top - 2 * gap;
 const below = window.innerHeight - anchor.bottom - 2 * gap;
 const opensBelow = below >= Number(panel.dataset.preferredHeight) || below >= above;
 panel.style.width = `${width}px`;
 panel.style.left = `${Math.max(gap, Math.min(anchor.left, window.innerWidth - width - gap))}px`;
 panel.style.top = opensBelow ? `${anchor.bottom + gap}px` : 'auto';
 panel.style.bottom = opensBelow ? 'auto' : `${window.innerHeight - anchor.top + gap}px`;
 panel.style.maxHeight = `${Math.max(0, opensBelow ? below : above)}px`;
}

function FilterDropdown({label, preferredHeight, children}) {
 const id = useId();
 const trigger = useRef(null);
 const panel = useRef(null);
 usePopoverPosition(trigger, panel, positionFilterPanel);
 return <>
  <button ref={trigger} type="button" className="awesome-text-button" popoverTarget={id}>{label}</button>
  <div ref={panel} id={id} popover="auto" className="anchored-popover awesome-filter-popover"
   role="group" aria-label={label} data-preferred-height={preferredHeight}>
   {children}
  </div>
 </>;
}

function toggleSelection(setFilters, field, value) {
 setFilters(current => ({
  ...current,
  [field]: current[field].includes(value)
   ? current[field].filter(selected => selected !== value)
   : [...current[field], value]
 }));
}

export function DomainFilters() {
 const {filters, setFilters} = useBrowse();
 return <div className="awesome-filters" role="group" aria-label="Filter by domain">
  {shortcutAreas.map(area => {
   const domain = area.domain ?? area.label;
   return <button key={area.id} type="button" className="awesome-filter-pill"
    aria-pressed={filters.domains.includes(domain)}
    onClick={() => toggleSelection(setFilters, 'domains', domain)}>{area.label}</button>;
  })}
 </div>;
}

export function VenueYearFilters() {
 const {entries, filters, setFilters} = useBrowse();
 const venues = useMemo(() => [...new Set(entries.map(entry => entry.venueAbbreviation).filter(Boolean))]
  .sort(alphabetical), [entries]);
 const years = useMemo(() => [...new Set(entries.map(entry => entry.year).filter(Boolean))]
  .sort((a, b) => b.localeCompare(a)), [entries]);

 const setYear = (field, year) => setFilters(current => ({...current, [field]: year}));

 return <>
  <FilterDropdown label="Choose venues" preferredHeight={224}>
   <div className="awesome-venue-options">
    {venues.map(venue => <button key={venue} type="button" className="awesome-filter-pill"
     aria-pressed={filters.venues.includes(venue)}
     onClick={() => toggleSelection(setFilters, 'venues', venue)}>{venue}</button>)}
   </div>
  </FilterDropdown>
  <FilterDropdown label="Choose years" preferredHeight={82}>
   <div className="awesome-year-options">
    <label>From
     <select value={filters.yearFrom} onChange={event => setYear('yearFrom', event.target.value)}>
      <option value="">Any year</option>
      {years.map(year => <option key={year} value={year} disabled={Boolean(filters.yearTo && year > filters.yearTo)}>{year}</option>)}
     </select>
    </label>
    <label>To
     <select value={filters.yearTo} onChange={event => setYear('yearTo', event.target.value)}>
      <option value="">Any year</option>
      {years.map(year => <option key={year} value={year} disabled={Boolean(filters.yearFrom && year < filters.yearFrom)}>{year}</option>)}
     </select>
    </label>
   </div>
  </FilterDropdown>
 </>;
}

export function SearchOptions() {
 const {searchOptions, setSearchOptions} = useBrowse();
 const id = useId();

 return <FilterDropdown label="Search Options" preferredHeight={270}>
  <div className="awesome-search-options">
   {searchOptionGroups.map(({field, label, choices}) => <fieldset key={field}>
    <legend>{label}</legend>
    {choices.map(([value, text]) => <label key={value}>
     <input type="radio" name={`${id}-${field}`} value={value} checked={searchOptions[field] === value}
      onChange={() => setSearchOptions(current => ({...current, [field]: value}))}/>
     {text}
    </label>)}
   </fieldset>)}
  </div>
 </FilterDropdown>;
}
