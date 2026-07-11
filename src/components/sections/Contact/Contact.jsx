import ElectricBorder from "../../ui/ElectricBorder";
import "./Contact.css";


function Contact(){


const faqs = [

{
question:"¿Qué tecnologías utilizo?",
answer:
"Frontend: React, JavaScript, HTML y CSS. Backend y desarrollo de APIs: Node.js y Express. Datos e infraestructura: PostgreSQL, SQL, Oracle SQL y herramientas de despliegue como Vercel."
},


{
question:"¿Qué tipo de soluciones desarrollo?",
answer:
"Desarrollo aplicaciones web modernas, páginas corporativas, sistemas administrativos y soluciones digitales personalizadas. Entre mis proyectos destacan el ERP Acero Total y mi plataforma CMS Full Stack."
},


{
question:"¿Qué tipo de oportunidades busco?",
answer:
"Estoy disponible para oportunidades como Full Stack Developer Junior, prácticas profesionales y proyectos freelance donde pueda aportar mis habilidades y seguir creciendo."
},


{
question:"¿Cómo podemos empezar a trabajar?",
answer:
"Puedes enviarme un mensaje desde el botón de contacto para conversar sobre una oportunidad laboral, una colaboración o el desarrollo de una solución web."
}

];


return(

<section className="contact">


<h2>
CONTACTO
</h2>


<div className="contact-layout">



<div className="contact-container">


<ElectricBorder
color="#00aaff"
speed={1.4}
chaos={0.08}
borderRadius={25}
>


<div className="contact-card">


<h3>
¿Tienes un proyecto en mente o buscas sumar talento a tu equipo?
</h3>


<p>

Estoy disponible para oportunidades como 
<strong> Full Stack Developer Junior </strong>
y para el desarrollo de soluciones web a medida
para tu negocio.

</p>


<a
href="mailto:tu-correo@gmail.com"
className="contact-button"
>

Enviar Mensaje

</a>


<div className="contact-links">

<a href="#">
GitHub
</a>

<a href="#">
LinkedIn
</a>

<a href="#">
WhatsApp
</a>

<a href="#">
Correo
</a>

</div>


</div>


</ElectricBorder>


</div>




<div className="faq">


<h3>
Preguntas frecuentes
</h3>


{
faqs.map((faq,index)=>(

<div className="faq-item" key={index}>


<h4>
{faq.question}
</h4>


<p>
{faq.answer}
</p>


</div>

))
}


</div>



</div>



</section>

)

}


export default Contact;