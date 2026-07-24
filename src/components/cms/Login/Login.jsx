import React, { useState } from "react";
import logoCapibara from "../../../assets/logoNeonCapibara.svg";
import "./Login.css";

function Login({ cerrar, alIngresarOk }) {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const enviarLogin = (e) => {
    e.preventDefault();

    const CORREO_MAESTRO = "zeus@admin.com";
    const CONTRASEÑA_MAESTRA = "capibara2026";

    if (correo === CORREO_MAESTRO && password === CONTRASEÑA_MAESTRA) {
      setError("");
      if (alIngresarOk) {
        alIngresarOk(); 
      }
    } else {
      setError("❌ Credenciales incorrectas, intenta de nuevo.");
    }
  };

  return (
    <div className="login-overlay">
      <div className="login-card">
        
        {/* LA X AL LADO IZQUIERDO */}
        <button type="button" className="cerrar-x-izq" onClick={cerrar}>
          ×
        </button>

        {/* IMAGEN MÁS GRANDE Y DEBAJO CAPIBARA-CODEX */}
        <div className="login-brand-wrapper">
          <img src={logoCapibara} alt="Logo Capibara Neón" className="login-logo-svg-huge" />
          <h2 className="login-brand-title">CAPIBARA-CODEX</h2>
        </div>

        <p className="login-subtitle">Panel de administración</p>

        {error && (
          <p className="error-login-msg">
            {error}
          </p>
        )}

        <form onSubmit={enviarLogin}>
          <input
            type="email"
            placeholder="Correo electrónico"
            value={correo}
            onChange={(e) => setCorreo(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit" className="btn-ingresar">
            Ingresar
          </button>
        </form>

      </div>
    </div>
  );
}

export default Login;
