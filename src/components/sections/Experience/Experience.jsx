import {useEffect,useState} from "react";
import "./Experience.css";
import NeonBorder from "../../ui/NeonBorder";
import Lightning from "../../ui/Lightning";
import ScrollReveal from "../../ui/ScrollReveal";

function Experience({data}){

const [isMobile,setIsMobile]=useState(false);


useEffect(()=>{

const checkMobile=()=>{

setIsMobile(window.innerWidth<=700);

};


checkMobile();


window.addEventListener(
"resize",
checkMobile
);


return()=>{

window.removeEventListener(
"resize",
checkMobile
);

};


},[]);



if(!data || !data.items){
return null;
}


return(

<section id="experience" className="experience">


{
!isMobile && (

<Lightning
hue={220}
xOffset={0}
speed={0.35}
intensity={0.3}
size={0.7}
/>

)
}



<ScrollReveal>

<h2>
Formación, Experiencia & Certificaciones
</h2>

</ScrollReveal>



<div className="timeline">


{
data.items.map((item,index)=>(


<ScrollReveal key={index}>


<div className="timeline-item">


<div className="timeline-point"></div>



<NeonBorder>


<div className="experience-card">


<span className="experience-year">
{item.year}
</span>


<h3>
{item.title}
</h3>


<h4>
{item.company}
</h4>


<p>
{item.description}
</p>


</div>


</NeonBorder>


</div>


</ScrollReveal>


))
}



</div>


</section>

);

}


export default Experience;