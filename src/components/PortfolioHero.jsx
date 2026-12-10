import { useEffect, useRef, useState } from "react";
import { useLang } from "../hooks/useLang.jsx";
import { useTheme } from "../hooks/useTheme.jsx";
import "../styles/light-hero.css";

export default function PortfolioHero({ loadSite, children, controls }) {
  const { isAr } = useLang();
  const { isDark } = useTheme();
  const section = useRef(null);
  const host = useRef(null);
  const canvas = useRef(null);
  const sceneRef = useRef(null);
  const mirror = useRef(isAr);
  mirror.current = isAr;
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let scene, size, frame, cancelled, visible = true, prior = 0;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const capture = new URLSearchParams(location.search).has("cap");
    const getProgress = () => {
      const el = section.current;
      const pin = el.firstElementChild;
      const span = el.offsetHeight - pin.offsetHeight;
      return span > 0 ? Math.max(0, Math.min(1, (pin.getBoundingClientRect().top - el.getBoundingClientRect().top) / span)) : 1;
    };
    const draw = (p, intro, clock) => {
      scene.setMirror(mirror.current);
      scene.setProgress(p);
      if (intro != null) scene.setForcedIntro(intro);
      if (clock != null) scene.setForcedClock(clock);
      scene.render(.016);
    };
    const tick = (now) => {
      frame = 0;
      if (!visible || document.hidden || cancelled) return;
      scene.setMirror(mirror.current);
      scene.setProgress(getProgress());
      scene.render(prior ? Math.min(.05, (now - prior) / 1000) : .016);
      prior = now;
      frame = requestAnimationFrame(tick);
    };
    const resume = () => {
      if (!frame && !capture && !reduce && visible && !document.hidden && scene) {
        prior = 0;
        frame = requestAnimationFrame(tick);
      }
    };
    let io, captureHook;
    setReady(false);
    Promise.all([loadSite(), import("../three/lightScene.js")]).then(([{ site, darkSite }, { createLightScene }]) => {
      if (cancelled) return;
      if (!canvas.current.getContext("webgl2", { antialias: true, alpha: false, stencil: false })) return;
      scene = createLightScene(canvas.current, isDark ? darkSite : site);
      sceneRef.current = scene;
      const seen = host.current.dataset.built === "true";
      host.current.dataset.built = "true";
      if (reduce || seen) scene.skipIntro();
      const resize = () => {
        if (cancelled) return;
        scene.setSize(host.current.clientWidth, host.current.clientHeight);
        draw(reduce ? 1 : getProgress());
      };
      resize();
      size = new ResizeObserver(resize);
      size.observe(host.current);
      if (capture) {
        captureHook = (p, intro, clock) => draw(p, intro, clock);
        window.__heroSetProgress = captureHook;
      } else if (!reduce) {
        io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; resume(); }, { rootMargin: "160px" });
        io.observe(host.current);
        document.addEventListener("visibilitychange", resume);
        resume();
      }
      setReady(true);
    }).catch((error) => { if (!cancelled) console.warn("Hero drawing unavailable", error); });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      size?.disconnect();
      io?.disconnect();
      document.removeEventListener("visibilitychange", resume);
      if (captureHook && window.__heroSetProgress === captureHook) delete window.__heroSetProgress;
      scene?.dispose();
      sceneRef.current = null;
    };
  }, [isDark, loadSite]);
  useEffect(() => {
    if (!sceneRef.current) return;
    sceneRef.current.setMirror(isAr);
    sceneRef.current.render(.016);
  }, [isAr]);
  return (
    <section className="light-hero" ref={section}>
      <div className="light-hero__pin">
        <div className="light-hero__layout">
          <div className="light-hero__copy">{children}</div>
          <div className="light-hero__model" aria-hidden="true" ref={host}>
            <canvas className={ready ? "is-ready" : ""} ref={canvas} />
          </div>
        </div>
      </div>
      {controls}
    </section>
  );
}
