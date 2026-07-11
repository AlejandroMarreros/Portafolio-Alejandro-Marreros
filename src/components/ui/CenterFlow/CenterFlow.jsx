import "./CenterFlow.css";

import postgresql from "../../../assets/iconosHerramientas/postgresql_.svg";
import oracle from "../../../assets/iconosHerramientas/oracle.png";
import react from "../../../assets/iconosHerramientas/react_circulo.svg";
import typescript from "../../../assets/iconosHerramientas/typescript_plain_logo_celeste.svg";
import javascript from "../../../assets/iconosHerramientas/javascript_icon_amarillo.svg";
import tailwind from "../../../assets/iconosHerramientas/file_type_tailwind_icon_130128.svg";
import css from "../../../assets/iconosHerramientas/file_type_css_icon_130661.svg";
import git from "../../../assets/iconosHerramientas/file_type_git_icon_130581.svg";
import vite from "../../../assets/iconosHerramientas/vite_logo_icon_249258.svg";
import node from "../../../assets/iconosHerramientas/file_type_node_verde.svg";


export default function CenterFlow(){


const skills=[
{name:"React",icon:react},
{name:"TypeScript",icon:typescript},
{name:"JavaScript",icon:javascript},
{name:"Tailwind",icon:tailwind},
{name:"CSS",icon:css},
{name:"Git",icon:git},
{name:"Vite",icon:vite},
{name:"Node.js",icon:node},
{name:"PostgreSQL",icon:postgresql},
{name:"Oracle SQL",icon:oracle}
];


return(

<div className="center-flow">


<div className="electric-ring"></div>


<div className="center-core">

<span className="core-gear">
⚙
</span>

</div>



{
skills.map((skill,index)=>{


const angle=(360 / skills.length)*index;


return(

<div
className="tech-node"
key={skill.name}
style={{
transform:`rotate(${angle}deg)`
}}
>


<div className="flow-line"></div>



<div
className="node-content"
style={{
transform:`rotate(-${angle}deg)`
}}
>


<div className="node-circle">

<img
src={skill.icon}
alt={skill.name}
/>

</div>


<p>
{skill.name}
</p>


</div>



</div>


)

})
}



</div>

)

}