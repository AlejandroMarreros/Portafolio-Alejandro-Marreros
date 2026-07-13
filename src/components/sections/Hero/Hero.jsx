import BlurText from "../../ui/BlurText";
import SplashCursor from "../../ui/SplashCursor";
import Lightning from "../../ui/Lightning";
import "./Hero.css";

function Hero() {
  const handleAnimationComplete = () => {
    console.log("Animación terminada");
  };

  return (
   <section id="home" className="hero">
      <SplashCursor />
      <Lightning hue={260} xOffset={0} speed={1} intensity={1} size={1} />

      <div className="hero-layout">
        <div className="hero-content">

          {/* Badge de Disponibilidad */}
          <div className="hero-badge">
            <span className="badge-dot"></span>
            Disponible para trabajar
          </div>

          <BlurText
            text="Desarrollo soluciones web modernas y escalables"
            delay={150}
            animateBy="words"
            direction="top"
            onAnimationComplete={handleAnimationComplete}
            className="hero-title"
          />

          <BlurText
            text="Full Stack Developer Junior especializado en aplicaciones web modernas, interfaces escalables y soluciones digitales."
            delay={100}
            animateBy="words"
            direction="top"
            className="hero-description"
          />

          {/* Botones de Acción (CTAs) */}
          <div className="hero-actions">

            <a href="#projects" className="neon-button primary">
              Ver Proyectos
            </a>

            <a href="#contact" className="neon-button">
              Contáctame
            </a>

          </div>
          {/* Reemplazo: Enfoque y Valores Profesionales */}
          <div className="hero-focus">
            <span>Mi Enfoque de Desarrollo:</span>
            <div className="focus-tags">
              <i className="focus-tag">⚡ Rendimiento Óptimo</i>
              <i className="focus-tag">🛡️ Código Limpio y Seguro</i>
              <i className="focus-tag">📱 Diseño Responsivo</i>
              <i className="focus-tag">🚀 Escalabilidad</i>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
