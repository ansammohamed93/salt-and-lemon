import { useEffect, useState } from "react";
import { loadDishes } from "../api/dishes.js";

// الحالات اللي الصفحة بتفرّق بينها: بنجيب، بطيء، جاهز لايف، أو نسخة محفوظة.
// "بطيء" بتظهر بعد ٧٠٠ مللي، عشان الحالة تبان مقصودة مش وميض.
export function useDishes() {
  const [state, setState] = useState({ status: "loading", meals: [], source: null });

  useEffect(() => {
    let alive = true;
    const ctrl = new AbortController();
    const slow = setTimeout(() => {
      if (alive) setState((s) => (s.status === "loading" ? { ...s, status: "slow" } : s));
    }, 700);

    loadDishes({ signal: ctrl.signal })
      .then(({ meals, source }) => {
        if (!alive) return;
        setState({ status: "ready", meals, source });
      })
      .catch(() => {
        if (!alive) return;
        setState({ status: "error", meals: [], source: null });
      })
      .finally(() => clearTimeout(slow));

    return () => {
      alive = false;
      clearTimeout(slow);
      ctrl.abort();
    };
  }, []);

  return state;
}
