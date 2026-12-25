import {mobileTargets} from './share-links.js';

export function openMobilePaper(paper, setChooser) {
  const links = mobileTargets(paper);
  if (links.length === 1) {
    window.open(links[0].url, '_blank', 'noopener,noreferrer');
    return;
  }
  if (links.length > 1) setChooser({paper, links});
}
