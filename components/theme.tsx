"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";


export function ThemeToggle() {
  const [light, setLight] = useState(false);
  useEffect(() => { setLight(document.documentElement.dataset.theme === "light"); }, []);
  return <button type="button" className="theme-toggle" aria-label="Light theme" aria-pressed={light} onClick={() => {
    const next = !light;
    document.documentElement.dataset.theme = next ? "light" : "dark";
    try { localStorage.setItem("portfolio-theme", next ? "light" : "dark"); } catch {}
    setLight(next);
  }}><span>{light ? <Sun size={18}/> : <Moon size={18}/>}</span></button>;
}
