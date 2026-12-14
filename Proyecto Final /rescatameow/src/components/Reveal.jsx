// REVEAL: hace que un bloque aparezca deslizándose desde la izquierda o la derecha cuando lo ves al bajar.
import { useEffect, useRef, useState } from "react";

export default function Reveal({ from = "left", children }) {
  const caja = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Vigila cuándo el bloque entra en pantalla
    const vigia = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setVisible(true); vigia.disconnect(); }
    }, { threshold: 0.15 });
    vigia.observe(caja.current);
    return () => vigia.disconnect();
  }, []);

  return <div ref={caja} className={`reveal from-${from} ${visible ? "visible" : ""}`}>{children}</div>;
}
