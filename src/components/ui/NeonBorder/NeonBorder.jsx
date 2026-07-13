import "./NeonBorder.css";

function NeonBorder({
children,
className=""
}){

return(

<div className={`neon-border ${className}`}>

<div className="neon-border-effect"></div>

<div className="neon-border-content">

{children}

</div>

</div>

);

}

export default NeonBorder;