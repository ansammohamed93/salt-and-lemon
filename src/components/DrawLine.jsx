import { useEffect, useRef, useState } from "react";
import { useReveal } from "../hooks/useReveal.js";

// الخط الليموني: بيتسحب مرة واحدة تحت العنوان، وبيتكرر كفاصل بين الأقسام.
export default function DrawLine({ width = "100%", className = "", thick = 2, curve = 10 }) {
  const [ref, visible] = useReveal({ threshold: 0.4 });
  const pathRef = useRef(null);
  const [len, setLen] = useState(0);

  // الطول بالبكسل: الـ stroke مش بيتكبر مع الـ SVG، فطول ثابت بيقسّم الخط لشرط.
  useEffect(() => {
    const el = pathRef.current;
    if (!el) return;
    const measure = () => setLen(el.getBoundingClientRect().width * 1.05);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const dash = len || 1;

  return (
    <span ref={ref} className={`drawline ${visible ? "is-drawn" : ""} ${className}`.trim()} aria-hidden="true">
      <svg viewBox={`0 0 100 ${curve}`} preserveAspectRatio="none" style={{ width }}>
        <path
          ref={pathRef}
          d={`M0 ${curve / 2} Q 50 ${curve / 2 - curve / 2.6} 100 ${curve / 2}`}
          fill="none"
          stroke="currentColor"
          strokeWidth={thick}
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          style={{ strokeDasharray: dash, strokeDashoffset: visible ? 0 : dash }}
        />
      </svg>
    </span>
  );
}
