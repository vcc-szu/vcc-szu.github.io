import React,{createContext,useContext,useEffect,useMemo,useState} from 'react';
import filterConfig from '../data/awesome_filters.json';
import {awesomeTopics} from './data.js';

const C=createContext(null);export const useBrowse=()=>useContext(C);
const emptyFilters={query:'',topics:[],requiredTags:[],anyTags:[]};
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

export function BrowseProvider({entries,children}){
 const [filters,setFilters]=useState(emptyFilters),[hash,setHash]=useState('#awesome');
 const [sort,setSort]=useState('newest');
 const tagOptions=useMemo(()=>getTagOptions(entries),[entries]);
 useEffect(()=>{
  let frame=0;
  const update=()=>{
   frame=0;
   if(location.hash.startsWith('#post/')){setHash('#posts');return;}
   const targets=[...document.querySelectorAll('#awesome,#posts')];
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
 return <C.Provider value={{entries,filters,setFilters,sort,setSort,tagOptions,hash}}>{children}</C.Provider>;
}
export function Navigation(){
 const {hash}=useBrowse();
 return <>{[['awesome','AWESOME'],['posts','POSTS']].map(([id,name])=>{
  const active=hash==='#'+id;
  return <a key={id} href={'#'+id} className={active?'active':''} aria-current={active?'location':undefined}>{name}</a>;
 })}</>;
}

export function AwesomeSearch(){
 const {filters,setFilters}=useBrowse();
 const search=event=>{
  const query=event.target.value;
  setFilters(current=>({...current,query}));
 };
 return <div role="search" aria-label="Awesome resources">
  <input className="awesome-search" aria-label="Search Awesome" type="search" placeholder="Search…" value={filters.query} onChange={search}/>
 </div>;
}

export function ClearFilters(){
 const {filters,setFilters}=useBrowse();
 const hasSelection=filters.topics.length||filters.requiredTags.length||filters.anyTags.length;
 return <button type="button" className="awesome-text-button" aria-label="Clear topics and tags" disabled={!hasSelection}
  onClick={()=>setFilters(current=>({...emptyFilters,query:current.query}))}>Clear</button>;
}

export function TagFilters(){
 const {filters,setFilters,tagOptions}=useBrowse();
 const [expanded,setExpanded]=useState(false);
 const {pinned,ordinary,preview}=tagOptions;
 const toggleTopic=topic=>setFilters(current=>({
  ...current,
  topics:current.topics.includes(topic)?current.topics.filter(item=>item!==topic):[...current.topics,topic]
 }));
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

 return <div id="awesome-tag-options" className="awesome-tag-filters" role="group" aria-label="Filter by topic and tags">
  {awesomeTopics.map(topic=><button key={topic} type="button" aria-label={`Topic: ${topic}`}
   aria-pressed={filters.topics.includes(topic)} onClick={()=>toggleTopic(topic)}>{topic}</button>)}
  {pinned.map(renderTag)}
  {(expanded?ordinary:preview).map(renderTag)}
  {preview.length<ordinary.length&&<div className="awesome-filter-actions">
   <button type="button" className="awesome-text-button" aria-expanded={expanded}
    aria-controls="awesome-tag-options" onClick={()=>setExpanded(!expanded)}>{expanded?'Less':'More'}</button>
  </div>}
 </div>;
}
