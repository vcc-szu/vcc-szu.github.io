import {useEffect} from 'react';

export function usePopoverPosition(trigger, popover, position, enabled = true) {
 useEffect(() => {
  const panel = popover.current;
  if (!enabled || !panel) return;

  const update = () => {
   const anchor = trigger.current?.getBoundingClientRect();
   if (anchor) position(anchor, panel);
  };
  const stop = () => {
   window.removeEventListener('resize', update);
   window.removeEventListener('scroll', update, true);
  };
  const onToggle = event => {
   if (event.newState === 'open') {
    update();
    window.addEventListener('resize', update);
    window.addEventListener('scroll', update, {capture: true, passive: true});
   } else stop();
  };
  panel.addEventListener('beforetoggle', onToggle);
  return () => {
   stop();
   panel.removeEventListener('beforetoggle', onToggle);
  };
 }, [trigger, popover, position, enabled]);
}
