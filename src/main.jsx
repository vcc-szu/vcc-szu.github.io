import MobilePage from './MobilePage';
import Posts from './Posts';
import {loadData} from './data.js';
import React, { useEffect, useRef, useState } from 'react';

import { createRoot } from 'react-dom/client';



import './style.css';

import Footer from './Footer';

import Banner from './Banner';

import Papers from './Papers';

import {BrowseProvider,Navigation} from './Browse';

import './footer.css';



function LabIcon(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="m3 10 9-7 9 7M5 9v12h14V9M9 21v-8h6v8" strokeLinecap="round" strokeLinejoin="round"/></svg>}
function RssIcon(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="5" cy="19" r="1" fill="currentColor"/><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/></svg>}
function GithubIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .8a11.3 11.3 0 0 0-3.57 22c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.5-.29-5.13-1.25-5.13-5.58 0-1.24.44-2.25 1.17-3.05-.12-.29-.51-1.44.11-3 0 0 .95-.3 3.11 1.16a10.8 10.8 0 0 1 5.66 0c2.16-1.46 3.11-1.16 3.11-1.16.62 1.56.23 2.71.11 3 .73.8 1.17 1.81 1.17 3.05 0 4.34-2.63 5.29-5.14 5.57.4.35.76 1.04.76 2.1v3.08c0 .3.21.65.78.54A11.3 11.3 0 0 0 12 .8Z"/></svg> }

function WechatMenu(){
 const [open,setOpen]=useState(false),[hover,setHover]=useState(false);
 const box=useRef(null),button=useRef(null);
 useEffect(()=>{const close=e=>{if(e.key==='Escape'){setOpen(false);setHover(false);button.current?.focus()}};const outside=e=>{if(!box.current?.contains(e.target)){setOpen(false);setHover(false)}};document.addEventListener('keydown',close);document.addEventListener('pointerdown',outside);return()=>{document.removeEventListener('keydown',close);document.removeEventListener('pointerdown',outside)}},[]);
 const visible=open||hover;
 return <div className="wechat-menu" ref={box} onPointerEnter={e=>{if(e.pointerType==='mouse')setHover(true)}} onPointerLeave={()=>setHover(false)} onBlur={e=>{if(!e.currentTarget.contains(e.relatedTarget)){setOpen(false);setHover(false)}}}>
 <button ref={button} className="github-button" aria-label="VCC微信公众号" aria-expanded={visible} aria-controls="wechat-card" onClick={()=>{setOpen(!open);setHover(false)}}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M14 14c-1.2.7-2.6 1-4 1l-4 2 1-3C2 11 3 5 8 4c4-1 8 1 9 4"/><path d="M21 17l1 3-3-1c-5 1-9-2-8-6s6-5 9-2c2 1 3 4 1 6Z"/><path d="M7 8h1m4 0h1m1 5h1m3 0h1"/></svg><span>WeChat</span></button>
 {visible&&<div id="wechat-card" className="wechat-card"><img src={`${import.meta.env.BASE_URL}assets/wechat-qrcode.png`} alt="VCC微信公众号二维码"/><p>关注 VCC 微信公众号</p><small>微信扫一扫，或长按识别二维码</small><button className="wechat-close" aria-label="关闭二维码" onClick={()=>{setOpen(false);setHover(false);button.current?.focus()}}>×</button></div>}
 </div>;
}

function App(){
 const [hash,setHash]=useState(location.hash);
 useEffect(()=>{const update=()=>{setHash(location.hash);if(location.hash.startsWith('#post/'))window.scrollTo(0,0)};addEventListener('hashchange',update);return()=>removeEventListener('hashchange',update)},[]);
 return <Home readerId={hash.startsWith('#post/')?hash.slice(6):null}/>;
}
function Home({readerId}) {
 const [mobile,setMobile]=useState(()=>matchMedia('(max-width:767px)').matches);
 useEffect(()=>{const media=matchMedia('(max-width:767px)');const change=()=>setMobile(media.matches);media.addEventListener('change',change);return()=>media.removeEventListener('change',change)},[]);
 useEffect(()=>{if(readerId){window.scrollTo({top:0,behavior:'instant'});return;}if(matchMedia('(max-width:767px)').matches){window.scrollTo({top:0,behavior:'instant'});return;}const id=location.hash.slice(1);const frame=requestAnimationFrame(()=>{if(id)document.getElementById(id)?.scrollIntoView()});return()=>cancelAnimationFrame(frame)},[readerId]);

 const [headerHidden,setHeaderHidden]=useState(false);

 const headerRef=useRef(null);

 useEffect(()=>{
  if(mobile){setHeaderHidden(false);return;}

  let previous=window.scrollY,anchor=window.scrollY,frame=0;

  const update=()=>{

   const current=Math.max(0,window.scrollY),height=headerRef.current?.offsetHeight||76;

   if(current<=height){setHeaderHidden(false);anchor=current}

   else if(Math.abs(current-anchor)>=10){setHeaderHidden(current>previous);anchor=current}

   previous=current;frame=0;

  };

  const scroll=()=>{if(!frame)frame=requestAnimationFrame(update)};

  const reveal=()=>{setHeaderHidden(false);anchor=window.scrollY;previous=window.scrollY};

  window.addEventListener('scroll',scroll,{passive:true});

  window.addEventListener('hashchange',reveal);

  return()=>{window.removeEventListener('scroll',scroll);window.removeEventListener('hashchange',reveal);if(frame)cancelAnimationFrame(frame)};

 },[mobile]);

 if(mobile)return <MobilePage readerId={readerId}/>;
 return <><header ref={headerRef} className={`header smart-header${headerHidden ? ' is-hidden' : ''}`} onFocusCapture={() => setHeaderHidden(false)}><div className="header-inner">

  <a className="brand" href="#highlight" aria-label="VCC Awesome home"><img src={`${import.meta.env.BASE_URL}assets/vcc-logo.png`} alt="VCC"/></a>

  <nav id="main-navigation" aria-label="Main navigation"><Navigation/></nav>

  <div className="header-actions"><WechatMenu/><a className="github-button repo-link" href="https://vcc.tech/" target="_blank" rel="noopener noreferrer" aria-label="Visit VCC laboratory website" title="VCC Home"><LabIcon/><span>VCC Home</span></a><a className="github-button repo-link" href="/feed.xml" aria-label="Subscribe via RSS" title="RSS feed"><RssIcon/><span>RSS</span></a>
  <a className="github-button repo-link" href="https://github.com/vcc-szu/vcc-szu.github.io" target="_blank" rel="noopener noreferrer" aria-label="View on GitHub"><GithubIcon/><span>View on GitHub</span></a></div>

 </div></header>{readerId?<main className="profile-stage" aria-label="Post reader"><section className="content-panel reader-panel"><Posts key={readerId} readerId={readerId}/></section></main>:<main className="profile-stage" aria-label="Page content"><section className="content-panel" aria-label="Page content"><h1 id="highlight" className="i_title"><img src={`${import.meta.env.BASE_URL}assets/tl.png`} alt=""/><span>Welcome to VCC Awesome</span><img src={`${import.meta.env.BASE_URL}assets/tr.png`} alt=""/></h1><Banner/><Papers/><Posts/></section></main>}<Footer/>

 </>;

}

loadData().then(()=>createRoot(document.getElementById('root')).render(<BrowseProvider><App/></BrowseProvider>)).catch(()=>{document.getElementById('root').textContent='Unable to load papers. Please refresh to retry.';});



























