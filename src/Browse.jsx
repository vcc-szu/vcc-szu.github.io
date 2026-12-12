import React,{createContext,useContext,useEffect,useMemo,useState} from 'react';
import filterConfig from '../data/awesome_filters.json';

const C=createContext(null);export const useBrowse=()=>useContext(C);
export const keywordSearchPrefix='keywords:';
const emptyFilters={query:'',domains:[],venues:[],yearFrom:'',yearTo:'',requiredTags:[],anyTags:[]};
const navigationItems=[['work','WORKS'],['posts','POSTS']];
const dictionaryOrder=new Intl.Collator('en',{sensitivity:'base'}).compare;
const tagDescriptions={
 neutral:'Not selected. Activate to require this tag.',
 required:'Required tag. Activate to switch to match any.',
 any:'Match-any tag. Activate to clear.'
};

function getTagOptions(entries){
 const counts=new Map();
 for(const entry of entries){
  for(const tag of entry.tags) counts.set(tag,(counts.get(tag)??0)+1);
 }
 const pins=new Set(filterConfig.pinnedTags);
 const pinned=[...pins].filter(tag=>counts.has(tag)).sort(dictionaryOrder);
 const ordinary=[...counts.keys()].filter(tag=>!pins.has(tag)).sort(dictionaryOrder);
 const preview=[...ordinary]
  .sort((a,b)=>counts.get(b)-counts.get(a)||dictionaryOrder(a,b))
  .slice(0,filterConfig.previewTagCount)
  .sort(dictionaryOrder);
 return {pinned,ordinary,preview};
}

export function BrowseProvider({entries,papers,children}){
 const [filters,setFilters]=useState(emptyFilters),[hash,setHash]=useState('#work');
 const [searchOptions,setSearchOptions]=useState({scope:'card',match:'all'});
 const [sort,setSort]=useState('newest');
 const [showAllWorks,setShowAllWorks]=useState(false);
 const tagOptions=useMemo(()=>getTagOptions(entries),[entries]);
 const clearFilters=query=>setFilters(current=>({...emptyFilters,query:query??current.query}));
 useEffect(()=>{
  let frame=0;
  const update=()=>{
   frame=0;
   if(location.hash.startsWith('#post/')){setHash('#posts');return;}
   const targets=navigationItems.map(([id])=>document.getElementById(id)).filter(Boolean);
   if(!targets.length)return;
   const line=100;
   let active=targets[0];
   for(const target of targets){if(target.getBoundingClientRect().top<=line+1)active=target;}
   if(window.scrollY>0&&window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-2)active=targets[targets.length-1];
   setHash('#'+active.id);
  };
  const schedule=()=>{if(!frame)frame=requestAnimationFrame(update)};
  const observer=new ResizeObserver(schedule);
  observer.observe(document.body);
  const mutations=new MutationObserver(schedule);
  mutations.observe(document.getElementById('root'),{childList:true,subtree:true});
  addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);addEventListener('hashchange',schedule);
  schedule();
  return()=>{cancelAnimationFrame(frame);observer.disconnect();mutations.disconnect();removeEventListener('scroll',schedule);removeEventListener('resize',schedule);removeEventListener('hashchange',schedule)};
 },[]);
 return <C.Provider value={{entries,papers,filters,setFilters,clearFilters,searchOptions,setSearchOptions,sort,setSort,tagOptions,hash,showAllWorks,setShowAllWorks}}>{children}</C.Provider>;
}
export function Navigation({onNavigate}){
 const {hash}=useBrowse();
 return <>{navigationItems.map(([id,name])=>{
  const active=hash==='#'+id;
  return <a key={id} href={'#'+id} className={active?'active':''} aria-current={active?'location':undefined} onClick={onNavigate}>{name}</a>;
 })}</>;
}

export function AwesomeSearch(){
 const {filters,setFilters}=useBrowse();
 const search=event=>{
  const query=event.target.value;
  setFilters(current=>({...current,query}));
 };
 return <div role="search" aria-label="Work sharing resources">
  <input className="awesome-search" aria-label="Search Work sharing" type="search" placeholder="Search…" value={filters.query} onChange={search}/>
 </div>;
}

export function ClearFilters(){
 const {filters,clearFilters}=useBrowse();
 const hasSelection=filters.domains.length||filters.venues.length||filters.yearFrom||filters.yearTo||
  filters.requiredTags.length||filters.anyTags.length;
 return <button type="button" className="awesome-text-button" aria-label="Clear filters" disabled={!hasSelection}
  onClick={()=>clearFilters()}>Clear</button>;
}

export function TagFilters(){
 const {filters,setFilters,tagOptions}=useBrowse();
 const [expanded,setExpanded]=useState(false);
 const {pinned,ordinary,preview}=tagOptions;
 if(!pinned.length&&!ordinary.length)return null;
 const cycleTag=tag=>setFilters(current=>{
  if(current.requiredTags.includes(tag))return {
   ...current,
   requiredTags:current.requiredTags.filter(item=>item!==tag),
   anyTags:[...current.anyTags,tag]
  };
  if(current.anyTags.includes(tag))return {
   ...current,
   anyTags:current.anyTags.filter(item=>item!==tag)
  };
  return {...current,requiredTags:[...current.requiredTags,tag]};
 });
 const renderTag=tag=>{
  const state=filters.requiredTags.includes(tag)?'required':filters.anyTags.includes(tag)?'any':'neutral';
  return <button key={tag} type="button" data-filter-state={state} aria-description={tagDescriptions[state]}
   onClick={()=>cycleTag(tag)}>{tag}</button>;
 };

 return <div id="awesome-tag-options" className="awesome-tag-filters" role="group" aria-label="Filter by tags">
  {pinned.map(renderTag)}
  {(expanded?ordinary:preview).map(renderTag)}
  {preview.length<ordinary.length&&<div className="awesome-filter-actions">
   <button type="button" className="awesome-text-button" aria-expanded={expanded}
    aria-controls="awesome-tag-options" onClick={()=>setExpanded(!expanded)}>{expanded?'Less':'More'}</button>
  </div>}
 </div>;
}
