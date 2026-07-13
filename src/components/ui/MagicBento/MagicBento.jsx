import "./MagicBento.css";
import GlareHover from "../GlareHover";


const cardData = [

  {
    title:"Frontend",
    description:"Desarrollo de interfaces web modernas y responsivas.",
    technologies:"React • JavaScript • TypeScript • Tailwind CSS",
    label:"⚛ Desarrollo web"
  },

  {
    title:"Backend",
    description:"Creación de APIs y servicios del lado servidor.",
    technologies:"Node.js • Express • PostgreSQL • Oracle SQL",
    label:"⚙ Servidor"
  },

  {
    title:"Frameworks UI",
    description:"Diseño con componentes reutilizables y modernos.",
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
    title:"Actualmente aprendiendo",
    description:"Tecnologías que estoy incorporando a mi stack.",
    technologies:"Python • Django • Java",
    label:"📚 Explorando"
  }

];


function MagicBento(){

  return(

    <div className="bento-section">


      <div className="card-grid">


        {
          cardData.map((card,index)=>(


            <GlareHover

              key={index}

              width="100%"
              height="100%"

              background="#070b16"

              borderRadius="20px"

              borderColor="rgba(0,140,255,.55)"

              glareColor="#008cff"

              glareOpacity={0.85}

              glareAngle={-35}

              glareSize={350}

              transitionDuration={900}

              className="magic-glare-card"

            >


              <div className="magic-bento-card">


                <div className="magic-bento-card__label">

                  {card.label}

                </div>



                <div>


                  <h3 className="magic-bento-card__title">

                    {card.title}

                  </h3>



                  <p className="magic-bento-card__description">

                    {card.description}

                  </p>



                  <p className="magic-bento-card__tech">

                    {card.technologies}

                  </p>


                </div>


              </div>


            </GlareHover>


          ))
        }


      </div>


    </div>

  );

}


export default MagicBento;