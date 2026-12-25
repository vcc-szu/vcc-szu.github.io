import React, {useMemo, useState} from 'react';
import LinkChooser from './LinkChooser';
import {openMobilePaper} from './open-paper.js';
import {asset, cardLinks, formatAuthors, mobileTargets} from './share-links.js';
import {parseSearchQuery, searchPapers} from './search-engine.js';
import useMobile from './useMobile';

function highlight(text, words) {
  const value = String(text ?? '');
  if (!words.length || !value) return value;
  const pattern = new RegExp(`(${words.map(word => word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'ig');
  return value.split(pattern).map((part, index) =>
    words.some(word => part.toLowerCase() === word) ? <mark key={index}>{part}</mark> : part
  );
}

function SearchCapsule({paper, words, mobile, onChoose}) {
  const targets = mobileTargets(paper);
  const content = (
    <>
      <div className="search-capsule-preview">
        {paper.image ? <img src={asset(paper.image)} alt="" /> : null}
      </div>
      <div className="search-capsule-body">
        <div className="search-capsule-meta">
          <span className="search-capsule-domain">{paper.domain}</span>
          <span>{paper.description || [paper.venueAbbreviation, paper.year].filter(Boolean).join(' ')}</span>
        </div>
        <h3>{highlight(paper.title, words)}</h3>
        {paper.authors ? <p className="search-capsule-authors">{highlight(formatAuthors(paper.authors), words)}</p> : null}
        {paper.abstract ? <p className="search-capsule-abstract">{highlight(paper.abstract, words)}</p> : null}
        {mobile ? null : (
          <div className="search-capsule-links">
            {cardLinks(paper).map(link => (
              <a key={`${link.label}-${link.url}`} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
            ))}
          </div>
        )}
      </div>
    </>
  );

  if (!mobile) return <article className="search-capsule">{content}</article>;

  if (targets.length === 1) {
    return (
      <article className="search-capsule">
        <a className="search-capsule-mobile" href={targets[0].url} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      </article>
    );
  }

  return (
    <article
      className="search-capsule search-capsule-mobile"
      role="button"
      tabIndex={0}
      onClick={() => openMobilePaper(paper, onChoose)}
      onKeyDown={event => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          openMobilePaper(paper, onChoose);
        }
      }}
    >
      {content}
    </article>
  );
}

export default function SearchResults({papers, query}) {
  const mobile = useMobile();
  const [chooser, setChooser] = useState(null);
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
            <SearchCapsule key={paper.id} paper={paper} words={parsed.words} mobile={mobile} onChoose={setChooser} />
          ))}
        </div>
      )}
      {chooser ? <LinkChooser paper={chooser.paper} links={chooser.links} onClose={() => setChooser(null)} /> : null}
    </div>
  );
}
