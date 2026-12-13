import { useEffect, useRef } from "react";
import "./ScrollReveal.css";
export default function ScrollReveal({children,className=""}) {
 const ref=useRef(null);
 useEffect(()=>{
  const el=ref.current;
  if(!el)return;
  if(!window.IntersectionObserver || window.matchMedia("(prefers-reduced-motion: reduce)").matches){el.classList.add("active");return;}
  const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){entry.target.classList.add("active");observer.unobserve(entry.target);}}},{threshold:0,rootMargin:"0px 0px 40px 0px"});
  observer.observe(el);return ()=>observer.disconnect();
 },[]);
 return <div ref={ref} className={`scroll-reveal ${className}`}>{children}</div>;
}
