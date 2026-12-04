import {loadData} from './data.js';
import React, { useEffect, useRef, useState } from 'react';

import { createRoot } from 'react-dom/client';



import './style.css';

import Footer from './Footer';

import Banner from './Banner';

import Papers from './Papers';

import {BrowseProvider,Navigation,FloatingBrowse} from './Browse';

import './footer.css';



function LabIcon(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18M5 6.5h14M5 17.5h14"/></svg>}
function RssIcon(){return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="5" cy="19" r="1" fill="currentColor"/><path d="M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16"/></svg>}
function GithubIcon() { return <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 .8a11.3 11.3 0 0 0-3.57 22c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.5-.29-5.13-1.25-5.13-5.58 0-1.24.44-2.25 1.17-3.05-.12-.29-.51-1.44.11-3 0 0 .95-.3 3.11 1.16a10.8 10.8 0 0 1 5.66 0c2.16-1.46 3.11-1.16 3.11-1.16.62 1.56.23 2.71.11 3 .73.8 1.17 1.81 1.17 3.05 0 4.34-2.63 5.29-5.14 5.57.4.35.76 1.04.76 2.1v3.08c0 .3.21.65.78.54A11.3 11.3 0 0 0 12 .8Z"/></svg> }

function App() {

 const [headerHidden,setHeaderHidden]=useState(false);

 const headerRef=useRef(null);

 useEffect(()=>{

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

 },[]);

 return <><header ref={headerRef} className={`header smart-header${headerHidden ? ' is-hidden' : ''}`} onFocusCapture={() => setHeaderHidden(false)}><div className="header-inner">

  <a className="brand" href="#highlight" aria-label="VCC Awesome home"><img src={`${import.meta.env.BASE_URL}assets/vcc-logo.png`} alt="VCC"/></a>

  <nav id="main-navigation" aria-label="Main navigation"><Navigation/></nav>

  <div className="header-actions"><a className="github-button repo-link" href="https://vcc.tech/" target="_blank" rel="noopener noreferrer" aria-label="Visit VCC laboratory website" title="VCC Home"><LabIcon/><span>VCC Home</span></a><a className="github-button repo-link" href="/feed.xml" aria-label="Subscribe via RSS" title="RSS feed"><RssIcon/><span>RSS</span></a>
  <a className="github-button repo-link" href="https://github.com/vcc-szu/vcc-szu.github.io" target="_blank" rel="noopener noreferrer" aria-label="View on GitHub"><GithubIcon/><span>View on GitHub</span></a></div>

 </div></header><main className="profile-stage" aria-label="Page content"><section className="content-panel" aria-label="Page content"><h1 id="highlight" className="i_title"><img src={`${import.meta.env.BASE_URL}assets/tl.png`} alt=""/><span>Welcome to VCC Awesome</span><img src={`${import.meta.env.BASE_URL}assets/tr.png`} alt=""/></h1><Banner/><Papers/><section id="posts" className="toolchain-section"><h2>Posts</h2><p className="posts-description">Posts including news, announcements, tech manuals, shared tools and so on are coming soon.</p></section></section></main><Footer/>

 <FloatingBrowse/></>;

}

loadData().then(()=>createRoot(document.getElementById('root')).render(<BrowseProvider><App/></BrowseProvider>)).catch(()=>{document.getElementById('root').textContent='Unable to load papers. Please refresh to retry.';});



























