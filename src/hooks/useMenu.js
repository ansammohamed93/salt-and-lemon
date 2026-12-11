import { useEffect, useState } from "react";
import { FALLBACK, loadMenu } from "../api/menu.js";

// بتبدأ بالنسخة المحفوظة على طول (فالصفحة مش فاضية ولا ثانية)، وبعدين
// بتحل اللايف لو وصل. source بيقول "live" أو "saved".
export function useMenu() {
  const [state, setState] = useState({ menu: FALLBACK, source: "saved" });

  useEffect(() => {
    const ctrl = new AbortController();
    let alive = true;
    loadMenu({ signal: ctrl.signal }).then((result) => {
      if (alive) setState(result);
    });
    return () => {
      alive = false;
      ctrl.abort();
    };
  }, []);

  return { ...state, loading: false };
}
