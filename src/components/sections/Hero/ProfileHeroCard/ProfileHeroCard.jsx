import perfil from "../../../../assets/images/perfil.jpeg";
import ElectricBorder from "../../../ui/ElectricBorder";
import "./ProfileHeroCard.css";
import senatiLogo from "../../../../assets/images/senati_logo-removebg-preview.png";

function ProfileHeroCard() {

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();

    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    card.style.setProperty("--x", `${x}%`);
    card.style.setProperty("--y", `${y}%`);
  };

  const handleMouseLeave = (e) => {
    e.currentTarget.style.setProperty("--x", "50%");
    e.currentTarget.style.setProperty("--y", "50%");
  };

  return (
    <ElectricBorder
      color="#4f8cff"
      speed={1}
      chaos={0.08}
      style={{
        borderRadius: 20
      }}
    >
      <div
        className="profile-card"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >

        <img
          src={perfil}
          className="profile-card-image"
          alt="Zeus Marruecos"
        />

        <div className="reflective-noise" />
        <div className="reflective-sheen" />
        <div className="hover-glare" />
        <div className="reflective-border" />

        <div className="profile-card-content">

         <div className="card-header">

  <div className="logo-container">
    <img
      src={senatiLogo}
      className="senati-logo"
      alt="SENATI"
    />
    <div className="logo-line"></div>
  </div>

  <span>
    Ingeniería de Desarrollo de Software
  </span>

</div>

          <div className="card-body">

            <h2>
              Alejandro
              <br />
              Marreros
            </h2>

            <p>
              JUNIOR DEVELOPER
            </p>

          </div>

          <div className="card-footer">

            <span>
              React · Node · TS
              <br />
              <span>FULLSTACK-001</span>
            </span>

            <span>
              ●
            </span>

          </div>

        </div>

      </div>
    </ElectricBorder>
  );
}

export default ProfileHeroCard;