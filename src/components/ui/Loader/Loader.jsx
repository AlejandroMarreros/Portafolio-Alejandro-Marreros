import "./Loader.css";
import logo from "../../../assets/logo/logoNeonCapibara.png";

export default function Loader() {
    return (
        <div className="loader-screen">
            <div id="container">

                <label className="loading-title">
                    Inicializando...
                </label>

                <div className="logo-container">
                    <div className="loading-circle sp1"></div>
                    <div className="loading-circle sp2"></div>
                    <div className="loading-circle sp3"></div>

                    <img
                        src={logo}
                        alt="CAPIBARA-CODEX"
                        className="loader-logo"
                    />
                </div>

                <div className="brand-name">
                    CAPIBARA<span>-CODEX</span>
                </div>

                <div className="loading-text">
                    Cargando sistema...
                </div>

                <div className="loader-bar">
                    <span></span>
                </div>

            </div>
        </div>
    );
}