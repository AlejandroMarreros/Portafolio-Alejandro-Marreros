import { Suspense, lazy, useState, useEffect, useRef } from "react";
import { useIsMobile } from "../../../hooks/useIsMobile";

import capibara from "../../../assets/logoNeonCapibara.svg";

import "./VisualFX.css";

const ElectricLogo = lazy(
  () => import("../ElectricLogo/ElectricLogo")
);

const CrystalizedBall = lazy(
  () => import("../CrystalizedBall/CrystalizedBall")
);

export default function VisualFX({
  variant = "logo",
  src,
  style,
  lightweightOnly = false,
  ...props
}) {

  const compact = useIsMobile(768);

  const reduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  const touch = window.matchMedia(
    "(pointer: coarse)"
  ).matches;

  const [failed, setFailed] = useState(false);

  const engineRef = useRef(null);

  useEffect(() => {
    const engine = engineRef.current;
    if (!engine) return;

    const handleLost = () => {
      setFailed(true);
    };

    engine.addEventListener(
      "webglcontextlost",
      handleLost,
      true
    );

    return () => {
      engine.removeEventListener(
        "webglcontextlost",
        handleLost,
        true
      );
    };
  }, [failed, touch, reduced, lightweightOnly]);


  const lightweight =
    reduced || touch || failed || lightweightOnly;

  const logo = src || capibara;

  const fallback = (
    <div
      className={`visual-fx-fallback ${
        reduced ? "visual-fx-reduced" : ""
      }`}
      style={style}
    >
      <img
        className="visual-fx-electric-image"
        src={logo}
        alt=""
        decoding="async"
      />
    </div>
  );

  if (lightweight) {
    return fallback;
  }

  const Heavy =
    variant === "ball"
      ? CrystalizedBall
      : ElectricLogo;

  return (
    <div
      className="visual-fx-engine"
      style={style}
      ref={engineRef}
    >
      <Suspense fallback={fallback}>
        <Heavy
          {...props}
          src={logo}
          style={{
            width: "100%",
            height: "100%"
          }}
          interactive={
            compact ? false : props.interactive
          }
        />
      </Suspense>
    </div>
  );
}
