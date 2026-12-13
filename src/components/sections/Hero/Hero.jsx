import { displayText } from "../../../utils/displayText";
import { safeLink } from "../../Dashboard/CMS/contentUtils";
import { useEffect, useState, lazy, Suspense } from "react";
import BlurText from "../../ui/BlurText";
const SplashCursor = lazy(() => import("../../ui/SplashCursor"));

import { useIsMobile } from "../../../hooks/useIsMobile";
import "./Hero.css";

function Hero({ data }) {
  const isMobile = useIsMobile(1024);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let frame = null;

    const handleScroll = () => {
      if (frame !== null) return;

      frame = requestAnimationFrame(() => {
        frame = null;

        const progress = Math.min(
          Math.max(window.scrollY / Math.max(window.innerHeight, 1), 0),
          1
        );

        setScrollProgress(progress);
      });
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (frame !== null) {
        cancelAnimationFrame(frame);
      }
    };
  }, []);

  if (!data || !data.visible) return null;

  return (
    <section id="home" className="hero">
      {!isMobile && !window.matchMedia("(pointer: coarse), (prefers-reduced-motion: reduce)").matches && <Suspense fallback={null}><SplashCursor /></Suspense>}

      {/* LOGO capibara de fondo (PC) / estático (móvil) */}
      <div className="hero-bg-logo" aria-hidden="true">

      </div>

      <div
        className="hero-layout"
        style={{ "--scroll-progress": scrollProgress }}
      >
        <div className="hero-content">
          {data.badge?.active && (
            <div className="hero-badge">
              <span className="badge-dot"></span>
              {data.badge.text}
            </div>
          )}

          <BlurText
            text={data.title}
            delay={150}
            animateBy="words"
            direction="top"
            className="hero-title"
          />

          <BlurText
            text={data.description}
            delay={100}
            animateBy="words"
            direction="top"
            className="hero-description"
          />

          <div className="hero-actions">
            {data.buttons?.map((button) => (
              <a key={button.id} href={safeLink(button.url)} className="neon-button">
                {displayText(button.text)}
              </a>
            ))}
          </div>

          <div className="hero-focus">
            <span>{displayText(data.focusTitle)}</span>
            <div className="focus-tags">
              {data.focusTags?.map((tag) => (
                <i key={tag.id} className="focus-tag">
                  {tag.type === "emoji" && displayText(tag.icon)}
                  {(tag.type === "svg" || tag.type === "url") && (
                    <img
                      src={tag.icon}
                      alt={displayText(tag.text)}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                  {displayText(tag.text)}
                </i>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
