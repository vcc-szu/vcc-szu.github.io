import {useEffect,useRef} from 'react';
export default function useSwipe(onSwipe){
 const start=useRef(null),blocked=useRef(false),timer=useRef(null),callback=useRef(onSwipe);
 callback.current=onSwipe;
 const reset=point=>{if(!point)return;point.visual.style.transition=point.transition;point.visual.style.translate='';point.visual.style.opacity=''};
 useEffect(()=>()=>{clearTimeout(timer.current);reset(start.current)},[]);
 const finish=(event,cancel=false)=>{
  const point=start.current;start.current=null;if(!point)return;
  const dx=event.clientX-point.x,dy=event.clientY-point.y;
  const commit=!cancel&&point.horizontal&&Math.abs(dx)>Math.min(70,point.width*.18)&&Math.abs(dx)>Math.abs(dy)*1.4;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(point.horizontal)blocked.current=true;
  if(commit&&!point.carousel&&!reduced){
   const direction=dx<0?1:-1;
   point.visual.style.transition='translate 130ms ease-out, opacity 130ms ease-out';
   point.visual.style.translate=`${-direction*point.width*.18}px 0`;
   point.visual.style.opacity='0';
   timer.current=setTimeout(()=>{reset(point);callback.current(direction);point.visual.animate([{translate:`${direction*24}px 0`,opacity:0},{translate:'0 0',opacity:1}],{duration:220,easing:'cubic-bezier(.2,.7,.2,1)'});timer.current=null},130);
  }else{
   point.visual.style.transition='translate 260ms cubic-bezier(.2,.7,.2,1), transform 260ms cubic-bezier(.2,.7,.2,1)';point.visual.style.translate='0 0';
   if(commit)callback.current(dx<0?1:-1);
   timer.current=setTimeout(()=>{reset(point);timer.current=null},270);
  }
 };
 return {
 onPointerDown:e=>{if(e.button!==0||timer.current||e.target.closest('input,textarea,select'))return;const visual=e.currentTarget.querySelector('.banner-track')||e.currentTarget.querySelector(':scope > img')||e.currentTarget;start.current={x:e.clientX,y:e.clientY,id:e.pointerId,visual,width:e.currentTarget.clientWidth,transition:visual.style.transition,carousel:visual.classList.contains('banner-track'),horizontal:false};blocked.current=false},
 onPointerMove:e=>{const p=start.current;if(!p||p.id!==e.pointerId)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;if(!p.horizontal){if(Math.abs(dy)>12&&Math.abs(dy)>Math.abs(dx)){reset(p);start.current=null;return}if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(dy)*1.4)return;p.horizontal=true;e.currentTarget.setPointerCapture(e.pointerId)}p.visual.style.transition='none';p.visual.style.translate=`${dx*(p.carousel?1:.55)}px 0`;},
 onPointerUp:e=>finish(e),
 onPointerCancel:e=>finish(e,true),
 onPointerLeave:e=>{if(e.pointerType==='mouse'&&start.current&&!e.currentTarget.hasPointerCapture(e.pointerId))finish(e,true)},
 onClickCapture:e=>{if(blocked.current){e.preventDefault();e.stopPropagation();blocked.current=false}},
 onDragStart:e=>e.preventDefault()
 };
}
