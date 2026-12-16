import React, {useEffect, useLayoutEffect, useRef} from 'react';
import Awesome from './Awesome';
import {keywordSearchPrefix, useBrowse} from './Browse';
import Keywords from './Keywords';
import Shortcut from './Shortcut';
import WorkBoard from './WorkBoard';
import ResearchRoutes from './routes/ResearchRoutes';
import './work-sharing.css';

const linksToResults = () => location.hash === '#awesome' || location.hash === '#papers';

export default function WorkSharing({mobile = false}) {
 const {filters, clearFilters, showAllWorks, setShowAllWorks} = useBrowse();
 const focusSearch = useRef(false);
 const keywordJump = useRef(null);

 useEffect(() => {
  const revealLinkedResults = () => {
   if (linksToResults()) setShowAllWorks(true);
  };
  revealLinkedResults();
  window.addEventListener('hashchange', revealLinkedResults);
  return () => window.removeEventListener('hashchange', revealLinkedResults);
 }, [setShowAllWorks]);

 useEffect(() => {
  if (!showAllWorks) return;
  const results = document.getElementById('awesome');
  if (focusSearch.current) {
   focusSearch.current = false;
   results.querySelector('input[type="search"]')?.focus();
  } else if (linksToResults()) {
   results.scrollIntoView();
  }
 }, [showAllWorks]);

 useLayoutEffect(() => {
  if (!showAllWorks || !keywordJump.current) return;
  const {focus} = keywordJump.current;
  keywordJump.current = null;
  const results = document.getElementById('awesome');
  if (focus) results.querySelector('input[type="search"]')?.focus({preventScroll: true});
  results.scrollIntoView();
 }, [filters, showAllWorks]);

 const revealResults = event => {
  focusSearch.current = event.detail === 0;
  setShowAllWorks(true);
 };

 const searchKeyword = (keyword, focus = false) => {
  keywordJump.current = {focus};
  clearFilters(`${keywordSearchPrefix} ${keyword}`);
  setShowAllWorks(true);
 };

 return <div id="work">
 <ResearchRoutes/>
 <WorkBoard/>
 <section className="work-sharing" aria-labelledby="work-sharing-title">
  <div className="work-sharing-heading">
   <h2 id="work-sharing-title">Work sharing</h2>
   {!showAllWorks && <button type="button" className="work-sharing-explore" onClick={revealResults}>
    Explore all works with enhanced filter options.
   </button>}
  </div>
  <Shortcut/>
  {showAllWorks && <Awesome mobile={mobile}/>}
  <Keywords onSelectKeyword={searchKeyword}/>
 </section>
 </div>;
}
