import React,{createContext,useContext,useEffect,useMemo,useState} from 'react';
import filterConfig from '../data/awesome_filters.json';
import {awesomeTopics} from './data.js';

const C=createContext(null);export const useBrowse=()=>useContext(C);
const emptyFilters={query:'',topic:'',tags:[]};
const dictionaryOrder=new Intl.Collator('en',{sensitivity:'base'}).compare;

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

export function TagFilters(){
 const {filters,setFilters,tagOptions}=useBrowse();
 const [expanded,setExpanded]=useState(false);
 const {pinned,ordinary,preview}=tagOptions;
 const setTopic=topic=>setFilters(current=>current.topic===topic?current:{...current,topic});
 const toggle=tag=>setFilters(current=>({
  ...current,
  tags:current.tags.includes(tag)?current.tags.filter(value=>value!==tag):[...current.tags,tag]
 }));
 const renderTag=tag=><button key={tag} type="button" aria-pressed={filters.tags.includes(tag)}
  onClick={()=>toggle(tag)}>{tag}</button>;

 return <div className="awesome-tag-filters">
  <div className="awesome-filter-pills" role="group" aria-label="Filter by topic">
   <button type="button" aria-pressed={!filters.topic} onClick={()=>setTopic('')}>All topics</button>
   {awesomeTopics.map(topic=><button key={topic} type="button" aria-pressed={filters.topic===topic}
    onClick={()=>setTopic(topic)}>{topic}</button>)}
  </div>
  <div id="awesome-tag-options" className="awesome-filter-pills" role="group" aria-label="Filter by tag">
   <button type="button" aria-pressed={filters.tags.length===0}
    onClick={()=>setFilters(current=>current.tags.length?{...current,tags:[]}:current)}>All tags</button>
   {pinned.map(renderTag)}
   {(expanded?ordinary:preview).map(renderTag)}
   {preview.length<ordinary.length&&<button type="button" className="awesome-more-tags" aria-expanded={expanded}
    aria-controls="awesome-tag-options" onClick={()=>setExpanded(!expanded)}>{expanded?'Less':'More'}</button>}
  </div>
 </div>;
}
