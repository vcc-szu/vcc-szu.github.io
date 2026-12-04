import {catalog,topics,tags,access} from './data.js';
import React,{createContext,useContext,useEffect,useRef,useState} from 'react';

const C=createContext(null);export const useBrowse=()=>useContext(C);
const empty={q:'',topics:[],tags:[],authors:[],venues:[],years:[]};
export function BrowseProvider({children}){
 const [filters,setFilters]=useState(empty),[hash,setHash]=useState('#highlight');
 const filtered=Object.values(filters).some(v=>v.length>0);
 const groups=[...new Set(catalog.papers.map(p=>p.topic||'unclassified'))];
 useEffect(()=>{
  let frame=0;
  const update=()=>{
   frame=0;
   if(location.hash.startsWith('#post/')){setHash('#posts');return;}
   const targets=[...document.querySelectorAll('#highlight,#papers,#posts')];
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
 return <C.Provider value={{filters,setFilters,filtered,groups,hash}}>{children}</C.Provider>;
}
export function Navigation(){const {hash}=useBrowse();return <>{[['highlight','HIGHLIGHT'],['papers','PAPERS'],['posts','POSTS']].map(([id,name])=><a key={id} href={'#'+id} className={hash==='#'+id?'active':''} aria-current={hash==='#'+id?'location':undefined}>{name}</a>)}</>}
export function Filters(){const {filters:f,setFilters}=useBrowse();const toggle=(key,value)=>setFilters(old=>({...old,[key]:old[key].includes(value)?old[key].filter(x=>x!==value):[...old[key],value]}));const lists={topics:[...Object.entries(topics).map(([id,t])=>[id,t.name]),['unclassified','Unclassified']],tags:Object.entries(tags).map(([id,t])=>[id,t.name]),authors:[...new Set(catalog.papers.flatMap(p=>p.authors))].sort().map(x=>[x,x]),venues:[...new Set(catalog.papers.map(p=>p.venue))].sort().map(x=>[x,x]),years:[...new Set(catalog.papers.map(p=>String(p.year)))].sort().reverse().map(x=>[x,x])};return <div className="browse-filters"><input aria-label="Search papers" type="search" placeholder="Search title, author, venue…" value={f.q} onChange={e=>setFilters({...f,q:e.target.value})}/>{Object.entries(lists).map(([key,items])=><details key={key}><summary>{key} {f[key].length>0&&`(${f[key].length})`}</summary><div className="filter-options">{items.map(([id,name])=><label key={id}><input type="checkbox" checked={f[key].includes(id)} onChange={()=>toggle(key,id)}/>{name}</label>)}</div></details>)}<button onClick={()=>setFilters({...empty})}>Reset</button></div>}
