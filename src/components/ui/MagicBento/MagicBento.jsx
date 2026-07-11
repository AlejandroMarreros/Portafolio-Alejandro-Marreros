import "./MagicBento.css";

const cardData=[
{
title:"Frontend",
description:"Desarrollo de interfaces web modernas y responsivas.",
technologies:"React • JavaScript • TypeScript • Tailwind CSS",
label:"⚛ Desarrollo web"
},
{
title:"Backend",
description:"Creación de APIs y manejo de servicios del lado servidor.",
technologies:"Node.js • Express • PostgreSQL • Oracle SQL",
label:"⚙ Servidor"
},
{
title:"Frameworks UI",
description:"Diseño de interfaces con componentes reutilizables.",
technologies:"Material UI • Ant Design • React Bits • Aceternity UI",
label:"🎨 Interfaces"
},
{
title:"Librerías",
description:"Herramientas para mejorar estructura y rendimiento.",
technologies:"React Router • Axios • Redux • Jest",
label:"📦 Herramientas"
},
{
title:"Sistemas",
description:"Entornos Linux para desarrollo y administración.",
technologies:"Linux • Rocky Linux",
label:"🖥 Entornos"
},
{
title:"Aprendiendo",
description:"Tecnologías y áreas que estoy explorando actualmente.",
technologies:"Django • Python • Java • Power BI • Machine Learning",
label:"📚 Explorando"
}
];

function MagicBento(){

return(
<div className="card-grid bento-section">

{cardData.map((card,index)=>(

<div
key={index}
className="magic-bento-card"
>

<div className="magic-bento-card__header">

<div className="magic-bento-card__label">
{card.label}
</div>

</div>


<div className="magic-bento-card__content">

<h2 className="magic-bento-card__title">
{card.title}
</h2>


<p className="magic-bento-card__description">
{card.description}
</p>


<p className="magic-bento-card__tech">
{card.technologies}
</p>


</div>


</div>

))}

</div>
);

}

export default MagicBento;