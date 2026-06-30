"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CONFIGURATOR_URL, nav } from "@/content/landing-copy";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function Header() {
  const [open, setOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const drawer = drawerRef.current;
    const menuButton = menuButtonRef.current;
    const focusable = drawer
      ? Array.from(drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
      : [];

    document.body.style.overflow = "hidden";
    const focusTimer = window.setTimeout(() => focusable[0]?.focus(), 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        return;
      }

      if (event.key !== "Tab" || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      menuButton?.focus();
    };
  }, [open]);

  const closeDrawer = () => setOpen(false);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Μετάβαση στο κύριο περιεχόμενο
      </a>

      <header
        id="site-header"
        onKeyDown={(event) => {
          if (event.key === "Escape") setMegaOpen(false);
        }}
      >
        <div className="wrap nav">
          <a className="brand" href="#top" aria-label="THIRAL — Αρχική">
            <Image
              src="/logos/thiral-logo-white.webp"
              alt="THIRAL Quality Products"
              width={120}
              height={30}
              sizes="120px"
              loading="eager"
              style={{ height: 30, width: "auto" }}
            />
          </a>

          <nav aria-label="Κύρια πλοήγηση">
            <ul className="nav-links">
              <li
                className={`has-mega${megaOpen ? " open" : ""}`}
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
                onBlur={(event) => {
                  if (!event.currentTarget.contains(event.relatedTarget)) {
                    setMegaOpen(false);
                  }
                }}
              >
                <button
                  className="mega-trigger"
                  type="button"
                  aria-expanded={megaOpen}
                  aria-controls="products-menu"
                  onClick={() => setMegaOpen((value) => !value)}
                >
                  {nav.productsLabel}
                </button>
                <div
                  className="mega"
                  id="products-menu"
                  aria-label="Κατηγορίες προϊόντων"
                >
                  <div className="mega-grid">
                    {nav.mega.map((col) => (
                      <div key={col.heading}>
                        <p className="mega-heading">{col.heading}</p>
                        <ul>
                          {col.items.map((item) => (
                            <li key={item.label}>
                              <a href={item.href} onClick={() => setMegaOpen(false)}>
                                {item.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </li>
              {nav.links.map((link) => (
                <li key={link.label}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav-actions">
            <a
              className="nav-cta"
              href={CONFIGURATOR_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Configurator (ανοίγει σε νέα καρτέλα)"
            >
              Configurator <span aria-hidden="true">→</span>
            </a>
            <nav className="lang" aria-label="Επιλογή γλώσσας">
              {nav.languages.map((language) => (
                <a
                  key={language.label}
                  href={language.href}
                  aria-current={language.current ? "page" : undefined}
                >
                  {language.label}
                </a>
              ))}
            </nav>
            <button
              ref={menuButtonRef}
              className="burger"
              type="button"
              aria-label={open ? "Κλείσιμο μενού" : "Άνοιγμα μενού"}
              aria-expanded={open}
              aria-controls="mobile-drawer"
              onClick={() => setOpen((value) => !value)}
            >
              <span aria-hidden="true" />
              <span aria-hidden="true" />
              <span aria-hidden="true" />
            </button>
          </div>
        </div>

        <div
          ref={drawerRef}
          id="mobile-drawer"
          className={`mobile-drawer${open ? " open" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label="Μενού πλοήγησης"
          aria-hidden={!open}
        >
          {nav.mega.map((col) => (
            <div key={col.heading}>
              <p className="mobile-drawer-heading">{col.heading}</p>
              <ul>
                {col.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      tabIndex={open ? 0 : -1}
                      onClick={closeDrawer}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="mobile-drawer-heading">Πλοήγηση</p>
            <ul>
              {nav.links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    tabIndex={open ? 0 : -1}
                    onClick={closeDrawer}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </header>
    </>
  );
}
