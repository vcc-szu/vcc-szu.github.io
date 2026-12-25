import React, {useMemo} from 'react';
import {asset, cardLinks, formatAuthors} from './share-links.js';
import {parseSearchQuery, searchPapers} from './search-engine.js';

function highlight(text, words) {
  const value = String(text ?? '');
  if (!words.length || !value) return value;
  const pattern = new RegExp(`(${words.map(word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'ig');
  return value.split(pattern).map((part, index) =>
    words.some(word => part.toLowerCase() === word) ? <mark key={index}>{part}</mark> : part
  );
}

export default function SearchResults({papers, query}) {
  const parsed = parseSearchQuery(query);
  const results = useMemo(
    () => searchPapers(papers, query).sort((a, b) => Number(b.year) - Number(a.year) || a.title.localeCompare(b.title)),
    [papers, query]
  );

  return (
    <div className="search-page">
      <div className="search-toolbar">
        <a className="search-back" href="./">Back to catalog</a>
        <form className="search-page-form" action={`${import.meta.env.BASE_URL}search.html`} method="get" role="search">
          <input type="search" name="q" defaultValue={parsed.raw} placeholder="Search title, author, abstract, keywords…" aria-label="Search shared works" autoComplete="off" />
        </form>
      </div>
      <div className="search-summary">
        <h2>{parsed.query ? <>Results for “{parsed.raw}”</> : 'All shared works'}</h2>
        <p>{results.length} {results.length === 1 ? 'work' : 'works'}</p>
      </div>
      {results.length === 0 ? (
        <p className="search-empty">No matching works. Try a different title, author, or keyword.</p>
      ) : (
        <div className="search-capsules">
          {results.map(paper => (
            <article key={paper.id} className="search-capsule">
              <div className="search-capsule-preview">
                {paper.image ? <img src={asset(paper.image)} alt="" /> : null}
              </div>
              <div className="search-capsule-body">
                <div className="search-capsule-meta">
                  <span className="search-capsule-domain">{paper.domain}</span>
                  <span>{paper.description || [paper.venueAbbreviation, paper.year].filter(Boolean).join(' ')}</span>
                </div>
                <h3>{highlight(paper.title, parsed.words)}</h3>
                {paper.authors ? <p className="search-capsule-authors">{highlight(formatAuthors(paper.authors), parsed.words)}</p> : null}
                {paper.abstract ? <p className="search-capsule-abstract">{highlight(paper.abstract, parsed.words)}</p> : null}
                <div className="search-capsule-links">
                  {cardLinks(paper).map(link => (
                    <a key={`${link.label}-${link.url}`} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
