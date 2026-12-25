import React, {useEffect} from 'react';

export default function LinkChooser({paper, links, onClose}) {
  useEffect(() => {
    const onKey = event => {
      if (event.key === 'Escape') onClose();
    };
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  if (!paper || !links?.length) return null;

  return (
    <div className="link-chooser" onClick={onClose}>
      <div className="link-chooser-panel" role="dialog" aria-modal="true" aria-labelledby="link-chooser-title" onClick={event => event.stopPropagation()}>
        <p id="link-chooser-title" className="link-chooser-title">{paper.title}</p>
        <p className="link-chooser-hint">This work has more than one link. Choose one to open.</p>
        <div className="link-chooser-list">
          {links.map(link => (
            <a key={`${link.label}-${link.url}`} href={link.url} target="_blank" rel="noopener noreferrer" onClick={onClose}>{link.label}</a>
          ))}
        </div>
        <button type="button" className="link-chooser-cancel" onClick={onClose}>Cancel</button>
      </div>
    </div>
  );
}
