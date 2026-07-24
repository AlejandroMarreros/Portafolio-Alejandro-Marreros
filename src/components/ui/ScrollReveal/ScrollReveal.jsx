import { useEffect, useRef } from "react";
import "./ScrollReveal.css";

function ScrollReveal({children, className=""}){

const ref = useRef(null);

useEffect(()=>{

const element = ref.current;

const observer = new IntersectionObserver(
(entries)=>{

entries.forEach(entry=>{

console.log("visible:", entry.isIntersecting);

if(entry.isIntersecting){

entry.target.classList.add("active");

}else{

entry.target.classList.remove("active");

}

});

},
{
threshold:0.15,
rootMargin:"0px 0px -100px 0px"
}
);


if(element){
observer.observe(element);
}


return ()=>{

if(element){
observer.disconnect();
}

};


},[]);


return (

<div
ref={ref}
className={`scroll-reveal ${className}`}
>

{children}

</div>

);

}

export default ScrollReveal;