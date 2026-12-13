
import { Settings, Download } from "lucide-react";

export default function SettingsPage({
  portfolioData,
  setPortfolioData
}) {

  const sections = [
    ["hero", "Inicio"],
    ["about", "Sobre mi"],
    ["experience", "Experiencia"],
    ["contact", "Contacto"]
  ];

  const toggle = (key) => {

    setPortfolioData(previous => ({
      ...previous,
      [key]: {
        ...previous[key],
        visible: previous[key]?.visible === false
      }
    }));

  };

  const downloadBackup = () => {

    const content = JSON.stringify(portfolioData, null, 2);

    const blob = new Blob(
      [content],
      { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;

    link.download =
      "CAPIBARA-CODEX-" +
      new Date().toISOString().slice(0, 10) +
      ".json";

    document.body.appendChild(link);
    link.click();
    link.remove();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  return (
    <section className="dashboard-page">

      <h1 className="dashboard-title">
        <Settings size={24} /> Configuracion
      </h1>

      <div className="dashboard-card">

        <h2>Visibilidad de secciones</h2>

        <p>
          Controla las secciones visibles del portafolio.
        </p>

        <div className="cms-settings-list">

          {sections.map(([key, label]) => (

            <label className="cms-setting-row" key={key}>

              <span>{label}</span>

              <input
                type="checkbox"
                checked={portfolioData[key]?.visible !== false}
                onChange={() => toggle(key)}
              />

            </label>

          ))}

        </div>

      </div>

      <div className="dashboard-card"><h2>Apariencia</h2><label className="cms-setting-row"><span>Intensidad de fondo</span><input type="range" min="20" max="100" value={portfolioData.appearance?.intensity ?? 85} onChange={e=>setPortfolioData(prev=>({...prev,appearance:{...prev.appearance,intensity:Number(e.target.value)}}))}/></label></div>
      <div className="dashboard-card">

        <h2>Respaldo del contenido</h2>

        <p>
          Descarga una copia JSON de la informacion
          que actualmente administra el CMS.
        </p>

        <button
          type="button"
          className="btn-add"
          onClick={downloadBackup}
        >
          <Download size={18} /> Descargar respaldo
        </button>

      </div>

    </section>
  );
}
