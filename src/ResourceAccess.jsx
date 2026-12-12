import React, {useId, useRef} from 'react';
import {resourceLabel} from './data.js';
import {usePopoverPosition} from './usePopoverPosition';
import './resource-access.css';

function positionResourceMenu(anchor, panel) {
 const gap = 8;
 const width = Math.min(232, window.innerWidth - 2 * gap);
 const left = Math.max(gap, Math.min(anchor.right - width, window.innerWidth - width - gap));
 const viewportHeight = window.innerHeight;
 const menuRoom = Math.min(200, viewportHeight - 2 * gap);
 const bottom = Math.max(gap, Math.min(viewportHeight - anchor.bottom + gap, viewportHeight - menuRoom - gap));
 panel.style.width = `${width}px`;
 panel.style.left = `${left}px`;
 panel.style.bottom = `${bottom}px`;
 panel.style.maxHeight = `${viewportHeight - bottom - gap}px`;
}

export default function ResourceAccess({title, links, className, label, onPreview, children}) {
 const menuId = useId();
 const trigger = useRef(null);
 const menu = useRef(null);
 const hasOptions = links.length > 1;

 usePopoverPosition(trigger, menu, positionResourceMenu, hasOptions);

 const triggerProps = {className, 'aria-label': label, onPointerEnter: onPreview, onFocus: onPreview};
 if (!links.length) return <span {...triggerProps} tabIndex={0}>{children}</span>;
 if (!hasOptions) {
  return <a {...triggerProps} href={links[0].url} target="_blank" rel="noopener noreferrer">{children}</a>;
 }

 return <>
  <button {...triggerProps} ref={trigger} type="button" popoverTarget={menuId}>{children}</button>
  <div ref={menu} id={menuId} popover="auto" className="anchored-popover resource-access-options"
   role="group" aria-label={`Access ${title}`} onPointerDown={event => event.stopPropagation()}>
   <ul>
    {links.map(link => <li key={link.url}>
     <a href={link.url} target="_blank" rel="noopener noreferrer" onClick={() => menu.current.hidePopover()}>
      {resourceLabel(link)} <span aria-hidden="true">↗</span>
     </a>
    </li>)}
   </ul>
  </div>
 </>;
}
