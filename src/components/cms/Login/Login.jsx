import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Eye, EyeOff, X } from "lucide-react";
import { supabase } from "../../../lib/supabaseClient";
import VisualFX from "../../ui/VisualFX";
import logoCapibara from "../../../assets/logoNeonCapibara.svg";
import "./Login.css";

export default function Login({ cerrar, alIngresarOk, reset = false }) {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [mostrar, setMostrar] = useState(false);
  const [recuperar, setRecuperar] = useState(false);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [mensaje, setMensaje] = useState("");
  const [sessionReady, setSessionReady] = useState(false);
  const [validSession, setValidSession] = useState(false);

  const cardRef = useRef(null);

  useEffect(() => {
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    cardRef.current?.focus();

    return () => {
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, []);

  useEffect(() => {
    if (!reset) return;

    let active = true;

    supabase.auth.getSession().then(({ data, error }) => {
      if (!active) return;
      setValidSession(Boolean(data?.session) && !error);
      setSessionReady(true);
    }).catch(() => {
      if (active) setSessionReady(true);
    });

    const { data } = supabase.auth.onAuthStateChange(
      (event, session) => {
        if (event === "PASSWORD_RECOVERY" ||
            event === "SIGNED_IN" ||
            event === "INITIAL_SESSION") {
          setValidSession(Boolean(session));
          setSessionReady(true);
        }
      }
    );

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, [reset]);

  const manejarTeclas = (event) => {
    if (event.key === "Escape" && !cargando && !reset) {
      cerrar();
    }

    if (event.key === "Tab") {
      const elements = cardRef.current?.querySelectorAll(
        'button:not(:disabled), input:not(:disabled), a[href]'
      );

      if (!elements?.length) return;

      const first = elements[0];
      const last = elements[elements.length - 1];

      if (event.shiftKey &&
          (document.activeElement === first ||
           document.activeElement === cardRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey &&
                 document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  };

  const enviar = async (event) => {
    event.preventDefault();
    if (cargando) return;

    setError("");
    setMensaje("");
    setCargando(true);

    try {
      if (reset) {
        if (!validSession) {
          throw new Error("Enlace inválido o sesión expirada.");
        }

        if (password.length < 12) {
          throw new Error("Utiliza al menos 12 caracteres.");
        }

        if (password !== confirmar) {
          throw new Error("Las contraseñas no coinciden.");
        }

        const { error } = await supabase.auth.updateUser({
          password
        });

        if (error) throw error;

        const { error: logoutError } =
          await supabase.auth.signOut();

        if (logoutError) throw logoutError;

        setPassword("");
        setConfirmar("");

        window.location.replace("/login");
        return;
      }

      if (recuperar) {
        const { error } =
          await supabase.auth.resetPasswordForEmail(
            correo.trim(),
            {
              redirectTo:
                window.location.origin + "/reset-password"
            }
          );

        if (error) throw error;

        setMensaje(
          "Si el correo está registrado, recibirás las instrucciones."
        );
        return;
      }

      const { data, error } =
        await supabase.auth.signInWithPassword({
          email: correo.trim(),
          password
        });

      if (error) throw error;

      if (!data.session) {
        throw new Error("No se pudo iniciar sesión.");
      }

      alIngresarOk();

    } catch (err) {
      setError(err.message || "No se pudo completar la operación.");
    } finally {
      setCargando(false);
    }
  };

  return createPortal(
    <div className="login-overlay">

      <div
        ref={cardRef}
        className="login-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="login-title"
        tabIndex={-1}
        onKeyDown={manejarTeclas}
      >

        {!reset && (
          <button
            className="cerrar-x-izq"
            type="button"
            onClick={cerrar}
            disabled={cargando}
            aria-label="Cerrar"
          >
            <X size={28} />
          </button>
        )}

        <div className="login-brand-wrapper">

          <div className="login-electric-logo" aria-hidden="true">
            <VisualFX
              variant="logo"
              src={logoCapibara}
              color="#00eaff"
              glowColor="#0055ff"
              scale={0.85}
              intensity={0.65}
              glow={0.65}
              strands={4}
              speed={1.6}
              interactive={false}
              thickness={1}
            />
          </div>

          <h2 id="login-title" className="login-brand-title">
            CAPIBARA-CODEX
          </h2>
        </div>

        <p className="login-subtitle">
          {reset
            ? "Establecer nueva contraseña"
            : recuperar
              ? "Recuperar contraseña"
              : "Panel de administración"}
        </p>

        {error && (
          <p role="alert" className="error-login-msg">
            {error}
          </p>
        )}

        {mensaje && (
          <p role="status" className="info-login-msg">
            {mensaje}
          </p>
        )}

        {reset && !sessionReady ? (
          <p>Verificando enlace de recuperación...</p>
        ) : reset && !validSession ? (
          <>
            <p>El enlace no es válido o ha expirado.</p>
            <button
              className="btn-link"
              onClick={() => window.location.replace("/login")}
            >
              Volver al Login
            </button>
          </>
        ) : (
          <form onSubmit={enviar}>

            {!reset && (
              <input
                type="email"
                aria-label="Correo electrónico"
                placeholder="Correo electrónico"
                value={correo}
                onChange={e => setCorreo(e.target.value)}
                autoComplete="username"
                required
                disabled={cargando}
              />
            )}

            {(!recuperar || reset) && (
              <div className="login-password-field">

                <input
                  type={mostrar ? "text" : "password"}
                  aria-label="Contraseña"
                  placeholder={reset ? "Nueva contraseña" : "Contraseña"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  autoComplete={reset ? "new-password" : "current-password"}
                  required
                  disabled={cargando}
                />

                <button
                  type="button"
                  className="login-password-toggle"
                  onClick={() => setMostrar(v => !v)}
                  aria-label={mostrar ? "Ocultar contraseña" : "Mostrar contraseña"}
                >
                  {mostrar ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>

              </div>
            )}

            {reset && (
              <input
                type={mostrar ? "text" : "password"}
                placeholder="Confirmar contraseña"
                aria-label="Confirmar contraseña"
                value={confirmar}
                onChange={e => setConfirmar(e.target.value)}
                autoComplete="new-password"
                required
                disabled={cargando}
              />
            )}

            <button
              className="btn-ingresar"
              type="submit"
              disabled={cargando}
            >
              {cargando
                ? "Procesando..."
                : reset
                  ? "Guardar contraseña"
                  : recuperar
                    ? "Enviar instrucciones"
                    : "Ingresar"}
            </button>

            {!reset && (
              <button
                type="button"
                className="btn-link"
                disabled={cargando}
                onClick={() => {
                  setRecuperar(v => !v);
                  setError("");
                  setMensaje("");
                  setPassword("");
                }}
              >
                {recuperar
                  ? "Volver al inicio de sesión"
                  : "¿Olvidaste tu contraseña?"}
              </button>
            )}

          </form>
        )}

      </div>
    </div>,
    document.body
  );
}
