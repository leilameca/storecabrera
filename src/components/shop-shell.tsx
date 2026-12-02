"use client";
import { useEffect, useState } from "react";
import { MotionConfig } from "motion/react";
import { X } from "lucide-react";
import { useShop } from "@/store/shop";
import { Header } from "./header";
import { Footer } from "./footer";
import { Cart } from "./cart";
import { WhatsAppFloat } from "./whatsapp-float";
export function ShopShell({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false),
    notice = useShop((s) => s.notice),
    notify = useShop((s) => s.notify);
  useEffect(() => {
    void useShop.persist.rehydrate();
    try {
      const saved = localStorage.getItem("cabrera-theme") === "dark";
      setDark(saved);
      document.documentElement.dataset.theme = saved ? "dark" : "light";
    } catch {
      /* Default remains light when storage is unavailable. */
    }
  }, []);
  useEffect(() => {
    if (!notice) return;
    const timer = setTimeout(() => notify(""), 3600);
    return () => clearTimeout(timer);
  }, [notice, notify]);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try {
      localStorage.setItem("cabrera-theme", next ? "dark" : "light");
    } catch {
      /* Theme still works for this session. */
    }
  }
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#main">
        Saltar al contenido
      </a>
      <Header dark={dark} toggleTheme={toggle} />
      {children}
      <Footer />
      <Cart />
      <WhatsAppFloat />
      <div
        role="status"
        aria-live="polite"
        className={`toast ${notice ? "visible" : ""}`}
      >
        {notice}
        {notice ? (
          <button aria-label="Cerrar aviso" onClick={() => notify("")}>
            <X size={16} />
          </button>
        ) : null}
      </div>
    </MotionConfig>
  );
}
