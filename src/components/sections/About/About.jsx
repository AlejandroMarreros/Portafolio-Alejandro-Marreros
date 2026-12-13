import { displayText } from "../../../utils/displayText";
import ProfileHeroCard from "./ProfileHeroCard";
import CenterFlow from "../../ui/CenterFlow";
import NeonBorder from "../../ui/NeonBorder";
import ScrollReveal from "../../ui/ScrollReveal";
import "./About.css";

function About({data}){

if(!data){
return null;
}

return(

<section id="about" className="about">

<h2>
{data.title}
</h2>


<div className="about-layout">


<div className="about-text-card">

<ScrollReveal>

<NeonBorder>

<div className="about-text">

{
data.paragraphs?.map((text,index)=>(

<p key={index}>
{text}
</p>

))
}

</div>

</NeonBorder>

</ScrollReveal>

</div>



<div className="about-profile">

<ScrollReveal delay={150}>

{data.profileCard?.visible !== false && <ProfileHeroCard data={data.profileCard}/>}

</ScrollReveal>

</div>



<div className="about-skills">

<div className="skills-grid">


{
data.skills
?.filter(skill=>skill.visible)
.map((skill,index)=>(


<ScrollReveal
key={skill.id}
delay={index*150}
>


<NeonBorder>


<div
className="skill-card"
style={{
backgroundImage:skill.background
?`url(${skill.background})`
:"none"
}}
>


<div className="skill-icon">

<img
src={skill.icon}
alt={skill.title}
/>

</div>



<h3>
{skill.title}
</h3>



<h4>
{skill.subtitle}
</h4>



<p>
{skill.description}
</p>



{
skill.features && (

<div className="skill-features">

{
skill.features.map((feature,index)=>(

<div
className="feature-item"
key={index}
>

<span className="feature-dot">
•
</span>

<span className="feature-text">
{displayText(feature)}
</span>

</div>

))

}

</div>

)

}




<div className="skill-tools">


{
skill.tools?.map((tool,index)=>(


<div
className="tool-item"
key={index}
>


{
tool.icon &&

<img
src={tool.icon}
alt={displayText(tool)}
/>

}


<span>
{displayText(tool)}
</span>


</div>


))

}


</div>


</div>


</NeonBorder>


</ScrollReveal>


))

}


</div>

</div>



<div className="about-flow-container">

<ScrollReveal delay={300}>

<CenterFlow/>

</ScrollReveal>

</div>



</div>


</section>

);

}

export default About;