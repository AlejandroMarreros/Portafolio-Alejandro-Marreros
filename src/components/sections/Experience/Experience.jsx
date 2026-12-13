
import "./Experience.css";
import NeonBorder from "../../ui/NeonBorder";

import ScrollReveal from "../../ui/ScrollReveal";

function Experience({data}){





if(!data || !data.items){
return null;
}


return(

<section id="experience" className="experience">






<ScrollReveal>

<h2>
{data.title || "Formación, Experiencia & Certificaciones"}
</h2>

</ScrollReveal>



<div className="timeline">


{
data.items.filter(item => item.visible !== false).map((item,index)=>(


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
{item.image && <img src={item.image} alt={item.title} loading="lazy" style={{maxWidth:"100%",borderRadius:12}} />}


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
