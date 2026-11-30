"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const FontLab = dynamic(() => import("./FontLab"), { ssr: false });

/** Carrega o laboratório de fontes só no navegador de quem abriu o site com ?fontes. */
export function FontLabLoader() {
  const [on, setOn] = useState(false);
  useEffect(() => {
    try {
      if (/[?&]fontes\b/.test(location.search)) localStorage.setItem("ak-font-lab", "1");
      setOn(localStorage.getItem("ak-font-lab") === "1");
    } catch {}
  }, []);
  return on ? <FontLab /> : null;
}
