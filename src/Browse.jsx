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
   const targets=[...document.querySelectorAll('#highlight,#papers,.topic-group[id],#posts')];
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
export function Navigation(){const {filtered,groups,hash}=useBrowse();const active=id=>hash==='#'+id||(id==='papers'&&hash.startsWith('#topic-'));const link=(id,name,sub=false)=><a key={id} className={`${active(id)?'active ':''}${sub?'topic-nav':''}`} href={'#'+id} aria-current={active(id)?'location':undefined}>{name}</a>;return <>{link('highlight','HIGHLIGHT')}{link('papers','PAPERS')}{!filtered&&<div className="topic-navigation">{groups.map(id=>link('topic-'+id,topics[id]?.name||'Unclassified',true))}</div>}{link('posts','POSTS')}</>}
export function Filters(){const {filters:f,setFilters}=useBrowse();const toggle=(key,value)=>setFilters(old=>({...old,[key]:old[key].includes(value)?old[key].filter(x=>x!==value):[...old[key],value]}));const lists={topics:[...Object.entries(topics).map(([id,t])=>[id,t.name]),['unclassified','Unclassified']],tags:Object.entries(tags).map(([id,t])=>[id,t.name]),authors:[...new Set(catalog.papers.flatMap(p=>p.authors))].sort().map(x=>[x,x]),venues:[...new Set(catalog.papers.map(p=>p.venue))].sort().map(x=>[x,x]),years:[...new Set(catalog.papers.map(p=>String(p.year)))].sort().reverse().map(x=>[x,x])};return <div className="browse-filters"><input aria-label="Search papers" type="search" placeholder="Search title, author, venue…" value={f.q} onChange={e=>setFilters({...f,q:e.target.value})}/>{Object.entries(lists).map(([key,items])=><details key={key}><summary>{key} {f[key].length>0&&`(${f[key].length})`}</summary><div className="filter-options">{items.map(([id,name])=><label key={id}><input type="checkbox" checked={f[key].includes(id)} onChange={()=>toggle(key,id)}/>{name}</label>)}</div></details>)}<button onClick={()=>setFilters({...empty})}>Reset</button></div>}
export function FloatingBrowse(){const [open,setOpen]=useState(false);const [panelTab,setPanelTab]=useState('navigation');const box=useRef(null),button=useRef(null);useEffect(()=>{if(!open)return;const close=e=>{if(e.key==='Escape'){setOpen(false);button.current?.focus()}};const outside=e=>{if(!box.current?.contains(e.target)&&!button.current?.contains(e.target))setOpen(false)};addEventListener('keydown',close);addEventListener('pointerdown',outside);return()=>{removeEventListener('keydown',close);removeEventListener('pointerdown',outside)}},[open]);return <>{open&&<aside ref={box} id="floating-browse" className="floating-browse" aria-label="Navigation and filters"><div className="floating-title">Browse<button aria-label="Close panel" onClick={()=>setOpen(false)}>×</button></div><div className="floating-tabs" role="tablist" aria-label="Panel contents">{[['navigation','Navigation'],['filters','Filters']].map(([id,label])=><button key={id} id={`browse-tab-${id}`} role="tab" aria-selected={panelTab===id} aria-controls={`browse-panel-${id}`} tabIndex={panelTab===id?0:-1} onClick={()=>setPanelTab(id)} onKeyDown={e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const next=e.key==='Home'?'navigation':e.key==='End'?'filters':panelTab==='navigation'?'filters':'navigation';setPanelTab(next);document.getElementById(`browse-tab-${next}`)?.focus()}}}>{label}</button>)}</div><div id="browse-panel-navigation" role="tabpanel" aria-labelledby="browse-tab-navigation" hidden={panelTab!=='navigation'}><nav className="floating-nav" aria-label="Floating navigation"><Navigation/></nav></div><div id="browse-panel-filters" role="tabpanel" aria-labelledby="browse-tab-filters" hidden={panelTab!=='filters'}><Filters/></div></aside>}<button ref={button} className="browse-ball" aria-label="Navigation and filters" aria-expanded={open} aria-controls="floating-browse" onClick={()=>setOpen(v=>!v)}>{open?'×':'☰'}</button></>}


