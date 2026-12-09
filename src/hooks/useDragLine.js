import { useCallback, useEffect, useRef, useState } from "react";

// The line is the control: it sets how much of the "after" photo shows.
// Pointer, touch and keyboard all drive the same value.
export function useDragLine(initial = 58) {
  const [value, setValue] = useState(initial);
  const [dragging, setDragging] = useState(false);
  const trackRef = useRef(null);

  const setFromClientX = useCallback((clientX) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    if (!rect.width) return;
    const rtl = getComputedStyle(track).direction === "rtl";
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const pct = rtl ? 100 - raw : raw;
    setValue(Math.max(6, Math.min(94, pct)));
  }, []);

  useEffect(() => {
    if (!dragging) return;
    const move = (e) => setFromClientX(e.touches ? e.touches[0].clientX : e.clientX);
    const stop = () => setDragging(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", stop);
    window.addEventListener("touchmove", move, { passive: true });
    window.addEventListener("touchend", stop);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", stop);
      window.removeEventListener("touchmove", move);
      window.removeEventListener("touchend", stop);
    };
  }, [dragging, setFromClientX]);

  const handleProps = {
    role: "slider",
    tabIndex: 0,
    "aria-valuemin": 6,
    "aria-valuemax": 94,
    "aria-valuenow": Math.round(value),
    onPointerDown: (e) => {
      e.preventDefault();
      setDragging(true);
      setFromClientX(e.clientX);
    },
    onKeyDown: (e) => {
      const rtl = e.currentTarget.closest(".beforeafter")?.dir === "rtl";
      const back = rtl ? "ArrowRight" : "ArrowLeft";
      const forward = rtl ? "ArrowLeft" : "ArrowRight";
      if (e.key === back) setValue((v) => Math.max(6, v - 4));
      else if (e.key === forward) setValue((v) => Math.min(94, v + 4));
      else return;
      e.preventDefault();
    },
  };

  return { value, dragging, trackRef, handleProps };
}
