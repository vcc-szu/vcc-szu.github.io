import React from 'react';
import {createRoot} from 'react-dom/client';
import {loadData} from './data.js';
import Chrome from './Chrome';
import SearchResults from './SearchResults';
import './share.css';
import './search.css';

const root = document.getElementById('root');
const query = new URLSearchParams(location.search).get('q') ?? '';

loadData().then(papers => {
  const entries = papers.filter(paper => paper.image);
  createRoot(root).render(
    <Chrome sharedCount={entries.length}>
      <SearchResults papers={entries} query={query} />
    </Chrome>
  );
}).catch(() => {
  root.textContent = 'Unable to load research resources. Please refresh to retry.';
});
