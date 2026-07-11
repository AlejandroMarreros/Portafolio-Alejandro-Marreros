import MagicBento from "../../ui/MagicBento";
import Lightning from "../../ui/Lightning";
import "./Skills.css";


function Skills(){

return(

<section className="skills">


<Lightning
hue={260}
xOffset={0}
speed={1}
intensity={1}
size={1}
/>


<h2>
Mis habilidades
</h2>


<MagicBento
textAutoHide={true}
enableStars
enableSpotlight
enableBorderGlow={true}
enableTilt={false}
enableMagnetism={false}
clickEffect
spotlightRadius={400}
particleCount={12}
glowColor="0,234,255"
/>


</section>

);

}

export default Skills;