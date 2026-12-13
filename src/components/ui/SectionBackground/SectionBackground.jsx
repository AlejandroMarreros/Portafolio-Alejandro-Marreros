import { useEffect, useRef, useState } from "react";
import VisualFX from "../VisualFX";
import Lightning from "../Lightning";
import { useIsMobile } from "../../../hooks/useIsMobile";
import capibara from "../../../assets/logoNeonCapibara.svg";
import "./SectionBackground.css";
export default function SectionBackground({variant="logo",children}) {
 const ref=useRef(null);const [visible,setVisible]=useState(false);
 const compact=useIsMobile(900);
 const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 useEffect(()=>{const el=ref.current;if(!el||!window.IntersectionObserver)return;let timer;
 const observer=new IntersectionObserver(([entry])=>{clearTimeout(timer);if(entry.isIntersecting)setVisible(true);else timer=setTimeout(()=>setVisible(false),900);},{rootMargin:"0px",threshold:0});observer.observe(el);return ()=>{clearTimeout(timer);observer.disconnect();};},[]);
 const heavy=visible&&!compact&&!reduced&&!window.matchMedia("(pointer: coarse)").matches;
 return <div ref={ref} className={`public-fx-section public-fx-${variant} ${visible?"fx-visible":""}`}>
 <div className="public-fx-background" aria-hidden="true">
 {variant==="logo"?<VisualFX lightweightOnly={!heavy} src={capibara} color="#00eaff" glowColor="#0055ff" scale={.85} strands={3} speed={1.5} intensity={.55} glow={.5} interactive={false}/>:heavy?<Lightning hue={215} speed={.8} intensity={.65} size={1.3} xOffset={0}/>:<svg className="public-fx-static-bolt cc-bolt" viewBox="0 0 300 500" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="#258cff" strokeWidth="2" strokeLinejoin="round"><path d="M165 0 148 42 171 61 115 113 144 130 102 193 159 207 121 267 174 283 116 351 147 370 97 500"/><path d="M115 113 55 150 72 185 15 235 M121 267 209 303 188 343 277 397 M116 351 48 407 75 444"/></g><path className="cc-bolt-core" fill="none" stroke="#baf6ff" strokeWidth=".8" d="M165 0 148 42 171 61 115 113 144 130 102 193 159 207 121 267 174 283 116 351 147 370 97 500"/></svg>}
 </div><div className="public-fx-content">{children}</div></div>;
}
