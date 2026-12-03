import React, {useEffect,useRef,useState} from 'react';
const slides = [{"image": "assets/banner/0.jpg", "href": "https://vcc.tech/research/2026/InfoBlend", "title": "InfoBlend"}, {"image": "assets/banner/1.jpg", "href": "https://vcc.tech/research/2026/NIEL", "title": "NIEL"}, {"image": "assets/banner/2.jpg", "href": "https://vcc.tech/research/2026/PointLLM-R", "title": "PointLLM-R"}, {"image": "assets/banner/3.jpg", "href": "https://vcc.tech/research/2026/AiS", "title": "AiS"}, {"image": "assets/banner/4.jpg", "href": "https://vcc.tech/research/2026/EmoStyle", "title": "EmoStyle"}, {"image": "assets/banner/5.jpg", "href": "https://vcc.tech/research/2026/ImgDecom", "title": "ImgDecom"}, {"image": "assets/banner/6.jpg", "href": "https://vcc.tech/research/2026/MVTracking", "title": "MVTracking"}, {"image": "assets/banner/7.jpg", "href": "https://vcc.tech/research/2026/SAEs", "title": "SAEs"}];
export default function Banner(){
 const [index,setIndex]=useState(0),[paused,setPaused]=useState(false);const touch=useRef(null);
 const move=n=>setIndex(i=>(i+n+slides.length)%slides.length);
 useEffect(()=>{if(paused||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const timer=setInterval(()=>setIndex(i=>(i+1)%slides.length),6000);return()=>clearInterval(timer)},[paused]);
 return <section className="research-banner" aria-label="VCC research highlights" aria-roledescription="carousel" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocusCapture={()=>setPaused(true)} onBlurCapture={e=>{if(!e.currentTarget.contains(e.relatedTarget))setPaused(false)}} onTouchStart={e=>{touch.current=e.touches[0].clientX}} onTouchEnd={e=>{if(touch.current!==null){const delta=e.changedTouches[0].clientX-touch.current;if(Math.abs(delta)>45)move(delta<0?1:-1);touch.current=null}}}>
 <div className="banner-card"><div className="banner-window"><div className="banner-track" style={{transform:`translateX(-${index*100}%)`}}>{slides.map((slide,i)=><a className="banner-slide" key={slide.image} href={slide.href} target="_blank" rel="noopener noreferrer" tabIndex={i===index?0:-1} aria-hidden={i!==index}><img src={`${import.meta.env.BASE_URL}${slide.image}`} alt={slide.title} loading={i===0?'eager':'lazy'}/></a>)}</div></div>
 </div><div className="banner-dots" aria-label="选择轮播图片">{slides.map((s,i)=><button key={s.image} aria-label={`第 ${i+1} 张：${s.title}`} aria-pressed={i===index} className={i===index?'selected':''} onClick={()=>setIndex(i)}/>)}</div>
 </section>
}




