import React,{useEffect,useRef} from 'react';
export default function FilterPopover({className,children}){
 const ref=useRef(null);
 useEffect(()=>{
  const outside=event=>{if(ref.current&&!ref.current.contains(event.target))ref.current.open=false};
  const escape=event=>{if(event.key==='Escape'&&ref.current?.open){ref.current.open=false;ref.current.querySelector('summary')?.focus()}};
  document.addEventListener('pointerdown',outside);
  document.addEventListener('keydown',escape);
  return()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)};
 },[]);
 return <details ref={ref} className={className}>{children}</details>;
}
