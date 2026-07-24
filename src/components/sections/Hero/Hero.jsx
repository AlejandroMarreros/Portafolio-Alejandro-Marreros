import {useState,useEffect} from "react";
import BlurText from "../../ui/BlurText";
import SplashCursor from "../../ui/SplashCursor";
import Lightning from "../../ui/Lightning";
import "./Hero.css";
import heroMobile from "../../../assets/fondo-HERO.jpg";

function Hero({data}){

const[isMobile,setIsMobile]=useState(window.innerWidth<=768);
const[scrollProgress,setScrollProgress]=useState(0);

useEffect(()=>{
const handleResize=()=>setIsMobile(window.innerWidth<=768);
window.addEventListener("resize",handleResize);
return()=>window.removeEventListener("resize",handleResize);
},[]);

useEffect(()=>{

const handleScroll=()=>{

const progress=Math.min(
window.scrollY / window.innerHeight,
1
);

setScrollProgress(progress);

};

window.addEventListener("scroll",handleScroll,{passive:true});

return()=>window.removeEventListener("scroll",handleScroll);

},[]);

const handleAnimationComplete=()=>{
console.log("Animación terminada");
};

if(!data||!data.visible){
return null;
}

return(
<section id="home" className="hero">

<SplashCursor/>

{isMobile?(
<img
src={heroMobile}
alt="Fondo Hero"
className="hero-mobile-bg"
/>
):(
<Lightning
hue={260}
xOffset={0}
speed={0.6}
intensity={0.8}
size={0.8}
/>
)}

<div
className="hero-layout"
style={{
"--scroll-progress":scrollProgress
}}
>

<div className="hero-content">

{data.badge?.active&&(
<div className="hero-badge">
<span className="badge-dot"></span>
{data.badge.text}
</div>
)}

<BlurText
text={data.title}
delay={150}
animateBy="words"
direction="top"
onAnimationComplete={handleAnimationComplete}
className="hero-title"
/>

<BlurText
text={data.description}
delay={100}
animateBy="words"
direction="top"
className="hero-description"
/>

<div className="hero-actions">

{data.buttons?.map(button=>(
<a
key={button.id}
href={button.url}
className="neon-button"
>
{button.text}
</a>
))}

</div>

<div className="hero-focus">

<span>{data.focusTitle}</span>

<div className="focus-tags">

{data.focusTags?.map(tag=>(

<i
key={tag.id}
className="focus-tag"
>

{tag.type==="emoji"&&tag.icon}

{(tag.type==="svg"||tag.type==="url")&&(
<img
src={tag.icon}
alt={tag.text}
/>
)}

{tag.text}

</i>

))}

</div>

</div>

</div>

</div>

</section>
);

}

export default Hero;