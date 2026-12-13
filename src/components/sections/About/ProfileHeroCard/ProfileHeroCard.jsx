import { displayText } from "../../../../utils/displayText";
import perfil from "../../../../assets/images/perfil.jpeg";
import ElectricBorder from "../../../ui/ElectricBorder";
import "./ProfileHeroCard.css";
import senatiLogo from "../../../../assets/images/senati_logo-removebg-preview.png";

function ProfileHeroCard({ data = {} }) {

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
          src={data.image || perfil}
          className="profile-card-image"
          alt={data.name || "Alejandro Marreros"}
        />

        <div className="reflective-noise" />
        <div className="reflective-sheen" />
        <div className="hover-glare" />

        <div className="profile-card-content">

          {/* Bloque Superior */}
          <div className="card-header">
            <div className="logo-container">
              <img
                src={data.logo || data.institutionLogo || senatiLogo}
                className="senati-logo"
                alt="SENATI"
              />
            </div>
            <span className="career-text">
              {data.career || "Ingeniería de Desarrollo de Software"}
            </span>
          </div>

          {/* Línea por debajo de los elementos superiores */}
          <div className="divider-line top-line"></div>

          {/* Bloque Central Centrado Absoluto */}
          <div className="card-body">
            <h2>
              {data.name || "Alejandro Marreros"}
            </h2>
            <p className="role-text">
              {data.role || "JUNIOR DEVELOPER"}
            </p>
          </div>

          {/* Línea sobre el elemento de abajo */}
          <div className="divider-line bottom-line"></div>

          {/* Bloque Inferior */}
          <div className="card-footer">
            <div className="footer-info">
              <span className="stack-text">{displayText(data.stack, "React · Node · TS")}</span>
              <span className="code-text">{displayText(data.code, "FULLSTACK-001")}</span>
            </div>
            <span className="status-dot">●</span>
          </div>

        </div>

      </div>
    </ElectricBorder>
  );
}

export default ProfileHeroCard;
