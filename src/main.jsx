import React from 'react';
import {createRoot} from 'react-dom/client';
import {loadData} from './data.js';
import Chrome from './Chrome';
import ShareCatalog from './ShareCatalog';
import './share.css';

const BASE = import.meta.env.BASE_URL;

function openResearchEditor(event) {
  if (!event.ctrlKey || event.altKey || event.metaKey || event.shiftKey ||
      event.key !== '/' || event.repeat || event.isComposing) return;
  event.preventDefault();
  location.assign(`${BASE}research-editor.html`);
}

addEventListener('keydown', openResearchEditor);
import.meta.hot?.dispose(() => removeEventListener('keydown', openResearchEditor));

const root = document.getElementById('root');
loadData().then(papers => {
  const entries = papers.filter(paper => paper.image);
  createRoot(root).render(<Chrome sharedCount={entries.length} catalogSearch><ShareCatalog papers={entries} /></Chrome>);
}).catch(() => {
  root.textContent = 'Unable to load research resources. Please refresh to retry.';
});
