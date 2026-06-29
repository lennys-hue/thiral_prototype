"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { nav, CONFIGURATOR_URL } from "@/content/landing-copy";

export default function Header() {
  const [open, setOpen] = useState(false);

  // Close the mobile drawer on Escape, and lock body scroll while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header id="site-header">
      <div className="wrap nav">
        <a className="brand" href="#top" aria-label="THIRAL — Αρχική">
          <Image
            src="/logos/thiral-logo-white.webp"
            alt="THIRAL Quality Products"
            width={120}
            height={30}
            priority
            style={{ height: 30, width: "auto" }}
          />
        </a>

        <nav aria-label="Κύρια πλοήγηση">
          <ul className="nav-links">
            <li className="has-mega">
              <a tabIndex={0}>{nav.productsLabel}</a>
              <div className="mega">
                <div className="mega-grid">
                  {nav.mega.map((col) => (
                    <div key={col.heading}>
                      <h4>{col.heading}</h4>
                      <ul>
                        {col.items.map((item) => (
                          <li key={item}>
                            <a href="#">{item}</a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </li>
            {nav.links.map((link) => (
              <li key={link}>
                <a href="#">{link}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <a
            className="nav-cta"
            href={CONFIGURATOR_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Configurator <span aria-hidden="true">→</span>
          </a>
          <div className="lang">
            {nav.languages.map((lang, i) => (
              <span key={lang} className={i === 0 ? "on" : undefined}>
                {lang}
              </span>
            ))}
          </div>
          <button
            className="burger"
            aria-label={open ? "Κλείσιμο μενού" : "Άνοιγμα μενού"}
            aria-expanded={open}
            aria-controls="mobile-drawer"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      <div
        id="mobile-drawer"
        className={`mobile-drawer${open ? " open" : ""}`}
        aria-hidden={!open}
      >
        {nav.mega.map((col) => (
          <div key={col.heading}>
            <h4>{col.heading}</h4>
            <ul>
              {col.items.map((item) => (
                <li key={item}>
                  <a href="#" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h4>Πλοήγηση</h4>
          <ul>
            {nav.links.map((link) => (
              <li key={link}>
                <a href="#" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
