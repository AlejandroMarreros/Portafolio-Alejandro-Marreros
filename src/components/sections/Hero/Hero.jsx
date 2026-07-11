import BlurText from "../../ui/BlurText";
import CenterFlow from "../../ui/CenterFlow";
import SplashCursor from "../../ui/SplashCursor";
import Lightning from "../../ui/Lightning";
import ProfileHeroCard from "./ProfileHeroCard";
import "./Hero.css";

function Hero(){
  const handleAnimationComplete=()=>{
    console.log("Animación terminada");
  };

  return(
    <section className="hero">
      <SplashCursor />

      <Lightning
        hue={260}
        xOffset={0}
        speed={1}
        intensity={1}
        size={1}
      />

      <div className="hero-layout">

        <div className="hero-content">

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

        </div>

        <div className="hero-profile">
          <ProfileHeroCard />
        </div>

      </div>

      <div className="hero-technologies">
        <CenterFlow />
      </div>

    </section>
  );
}

export default Hero;