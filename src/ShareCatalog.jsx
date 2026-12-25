import React, {useEffect, useMemo, useState} from 'react';
import LinkChooser from './LinkChooser';
import {openMobilePaper} from './open-paper.js';
import {asset, cardLinks, hasDataset, mobileTargets} from './share-links.js';
import useMobile from './useMobile';

const domainOrder = [
  'Computer Graphics',
  'Computer Vision',
  'Visualization',
  'Human Computer Interaction',
  'Robotics',
  'System & Control',
  'Machine Learning'
];

const slug = domain => domain.toLowerCase().replace(/&/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function CatalogCard({paper, mobile, onChoose}) {
  const links = cardLinks(paper);
  const targets = mobileTargets(paper);
  const venue = paper.description || [paper.venueAbbreviation, paper.year].filter(Boolean).join(' ');
  const preview = paper.image ? (
    mobile ? (
      <figure className="share-card-preview">
        <img src={asset(paper.image)} alt={paper.title} />
        {hasDataset(paper) ? <span className="share-card-dataset">Dataset</span> : null}
        {venue ? <figcaption>{venue}</figcaption> : null}
      </figure>
    ) : <img src={asset(paper.image)} alt={paper.title} />
  ) : null;
  const body = (
    <>
      {preview}
      <div className="share-card-content">
        <div className="share-card-title">{paper.title}</div>
        {mobile ? null : <div className="share-card-info">{venue}</div>}
        {mobile ? null : (
          <div className="share-card-links">
            {links.map(link => (
              <a key={`${link.label}-${link.url}`} href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
            ))}
          </div>
        )}
      </div>
    </>
  );

  if (!mobile) return <article className="share-card">{body}</article>;

  if (targets.length === 1) {
    return (
      <article className="share-card">
        <a className="share-card-mobile" href={targets[0].url} target="_blank" rel="noopener noreferrer">
          {body}
        </a>
      </article>
    );
  }

  return (
    <article
      className="share-card share-card-mobile"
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
      {body}
    </article>
  );
}

export default function ShareCatalog({papers}) {
  const mobile = useMobile();
  const [chooser, setChooser] = useState(null);
  const groups = useMemo(() => {
    const byDomain = new Map(domainOrder.map(domain => [domain, []]));
    for (const paper of papers) {
      if (!byDomain.has(paper.domain)) byDomain.set(paper.domain, []);
      byDomain.get(paper.domain).push(paper);
    }
    return [...byDomain.entries()]
      .map(([domain, items]) => ({
        domain,
        id: slug(domain),
        papers: items.slice().sort((a, b) => Number(b.year) - Number(a.year) || a.title.localeCompare(b.title))
      }))
      .filter(group => group.papers.length);
  }, [papers]);

  const [active, setActive] = useState(groups[0]?.id ?? '');

  useEffect(() => {
    const update = () => {
      const offset = 160;
      let current = groups[0]?.id ?? '';
      for (const group of groups) {
        const node = document.getElementById(group.id);
        if (node && node.getBoundingClientRect().top <= offset) current = group.id;
      }
      setActive(current);
    };
    update();
    addEventListener('scroll', update, {passive: true});
    addEventListener('resize', update);
    return () => {
      removeEventListener('scroll', update);
      removeEventListener('resize', update);
    };
  }, [groups]);

  return (
    <div className="share-catalog">
      <nav className="share-sidebar" aria-label="Research domains">
        <form className="share-search" action={`${import.meta.env.BASE_URL}search.html`} method="get" role="search">
          <input type="search" name="q" placeholder="Search works…" aria-label="Search shared works" autoComplete="off" />
        </form>
        <ul className="share-nav">
          {groups.map(group => (
            <li key={group.id}>
              <a className={active === group.id ? 'active' : undefined} href={`#${group.id}`} onClick={event => {
                event.preventDefault();
                const node = document.getElementById(group.id);
                if (!node) return;
                const top = node.getBoundingClientRect().top + window.scrollY - 80;
                window.scrollTo(0, top);
                history.replaceState(null, '', `#${group.id}`);
                setActive(group.id);
              }}>
                <span className="share-nav-label">{group.domain}</span>
                <span className="share-nav-count">{group.papers.length}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="share-content">
        {groups.map(group => (
          <section key={group.id} id={group.id} className="share-section">
            <h2 className="share-section-title">{group.domain}</h2>
            <div className="share-cards">
              {group.papers.map(paper => (
                <CatalogCard key={paper.id} paper={paper} mobile={mobile} onChoose={setChooser} />
              ))}
            </div>
          </section>
        ))}
      </div>
      {chooser ? <LinkChooser paper={chooser.paper} links={chooser.links} onClose={() => setChooser(null)} /> : null}
    </div>
  );
}
