"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { CONFIGURATOR_URL, nav } from "@/content/landing-copy";
import { megaMenu, mobileMenuActions } from "@/content/mega-menu";

const FOCUSABLE_SELECTOR =
  'a[href]:not([tabindex="-1"]), button:not([disabled]):not([tabindex="-1"]), [tabindex]:not([tabindex="-1"])';

export default function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const closeMegaMenu = () => setActiveMenu(null);
  const closeDrawer = () => setDrawerOpen(false);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) closeMegaMenu();
    };
    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const onBreakpointChange = () => {
      if (desktopQuery.matches) setDrawerOpen(false);
      else closeMegaMenu();
    };

    document.addEventListener("pointerdown", onPointerDown);
    desktopQuery.addEventListener("change", onBreakpointChange);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      desktopQuery.removeEventListener("change", onBreakpointChange);
    };
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;

    const previousOverflow = document.body.style.overflow;
    const drawer = drawerRef.current;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    document.body.classList.add("mobile-menu-open");

    const focusTimer = window.setTimeout(() => {
      drawer?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)?.focus();
    }, 60);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDrawer();
        return;
      }
      if (event.key !== "Tab" || !drawer) return;

      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
      ).filter((element) => element.getClientRects().length > 0);
      if (focusable.length === 0) return;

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
      document.body.classList.remove("mobile-menu-open");
      menuButton?.focus();
    };
  }, [drawerOpen]);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Μετάβαση στο κύριο περιεχόμενο
      </a>

      <header
        ref={headerRef}
        id="site-header"
        onMouseLeave={closeMegaMenu}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            closeMegaMenu();
            (event.target as HTMLElement).blur();
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) closeMegaMenu();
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

          <nav className="desktop-navigation" aria-label="Κύρια πλοήγηση">
            <ul className="nav-links">
              {megaMenu.map((section) => {
                const isActive = activeMenu === section.id;
                const triggerId = `mega-trigger-${section.id}`;
                const panelId = `mega-panel-${section.id}`;

                return (
                  <li
                    className={`has-mega${isActive ? " open" : ""}`}
                    key={section.id}
                    onMouseEnter={() => setActiveMenu(section.id)}
                  >
                    <button
                      className="mega-trigger"
                      id={triggerId}
                      type="button"
                      aria-expanded={isActive}
                      aria-controls={panelId}
                      aria-haspopup="true"
                      onClick={() => setActiveMenu(isActive ? null : section.id)}
                      onFocus={() => setActiveMenu(section.id)}
                    >
                      {section.label}
                      <span className="nav-chevron" aria-hidden="true">⌄</span>
                    </button>

                    <div
                      className="mega"
                      id={panelId}
                      aria-labelledby={triggerId}
                      aria-hidden={!isActive}
                    >
                      <div className="mega-shell">
                        <div className="mega-intro">
                          <p className="mega-eyebrow">{section.eyebrow}</p>
                          <p>{section.intro}</p>
                        </div>

                        <div
                          className="mega-groups"
                          style={{
                            gridTemplateColumns: `repeat(${Math.min(section.groups.length, 4)}, minmax(0, 1fr))`,
                          }}
                        >
                          {section.groups.map((group) => (
                            <section className="mega-group" key={group.heading}>
                              <p className="mega-heading">{group.heading}</p>
                              {group.description ? <p className="mega-description">{group.description}</p> : null}
                              <ul>
                                {group.links.map((item) => (
                                  <li key={`${group.heading}-${item.label}`}>
                                    <a
                                      href={item.href}
                                      tabIndex={isActive ? 0 : -1}
                                      onClick={closeMegaMenu}
                                    >
                                      <span aria-hidden="true">↗</span>{item.label}
                                    </a>
                                  </li>
                                ))}
                              </ul>
                            </section>
                          ))}
                        </div>

                        <a
                          className="mega-card"
                          href={section.cta.href}
                          tabIndex={isActive ? 0 : -1}
                          onClick={closeMegaMenu}
                        >
                          <span className="mega-card-kicker">Προτεινόμενη διαδρομή</span>
                          <strong>{section.cta.label}</strong>
                          <span>{section.cta.description}</span>
                          <b aria-hidden="true">→</b>
                        </a>
                      </div>
                    </div>
                  </li>
                );
              })}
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
              aria-label={drawerOpen ? "Κλείσιμο μενού" : "Άνοιγμα μενού"}
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              onClick={() => setDrawerOpen((value) => !value)}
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
          className={`mobile-drawer${drawerOpen ? " open" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-label="Μενού πλοήγησης"
          aria-hidden={!drawerOpen}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) closeDrawer();
          }}
        >
          <div className="mobile-drawer-panel">
            <div className="mobile-drawer-top">
              <span>Μενού</span>
              <button
                className="drawer-close"
                type="button"
                tabIndex={drawerOpen ? 0 : -1}
                aria-label="Κλείσιμο μενού"
                onClick={closeDrawer}
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <div className="mobile-menu-sections">
              {megaMenu.map((section) => {
                const isExpanded = mobileSection === section.id;
                const mobilePanelId = `mobile-section-${section.id}`;
                return (
                  <section className="mobile-menu-section" key={section.id}>
                    <button
                      className="mobile-menu-trigger"
                      type="button"
                      tabIndex={drawerOpen ? 0 : -1}
                      aria-expanded={isExpanded}
                      aria-controls={mobilePanelId}
                      onClick={() => setMobileSection(isExpanded ? null : section.id)}
                    >
                      <span>{section.label}</span>
                      <span aria-hidden="true">{isExpanded ? "−" : "+"}</span>
                    </button>
                    <div
                      className="mobile-menu-content"
                      id={mobilePanelId}
                      aria-hidden={!isExpanded}
                    >
                      <div className="mobile-menu-content-inner">
                        <p>{section.intro}</p>
                        {section.groups.map((group) => (
                          <div className="mobile-menu-group" key={group.heading}>
                            <p className="mobile-menu-group-heading">{group.heading}</p>
                            <ul>
                              {group.links.map((item) => (
                                <li key={`${group.heading}-${item.label}`}>
                                  <a
                                    href={item.href}
                                    tabIndex={drawerOpen && isExpanded ? 0 : -1}
                                    onClick={closeDrawer}
                                  >
                                    {item.label}<span aria-hidden="true">→</span>
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                        <a
                          className="mobile-section-cta"
                          href={section.cta.href}
                          tabIndex={drawerOpen && isExpanded ? 0 : -1}
                          onClick={closeDrawer}
                        >
                          {section.cta.label}<span aria-hidden="true">→</span>
                        </a>
                      </div>
                    </div>
                  </section>
                );
              })}
            </div>

            <div className="mobile-drawer-actions">
              {mobileMenuActions.map((action, index) => (
                <a
                  className={index === 0 ? "btn btn-primary" : "btn btn-ghost"}
                  href={action.href}
                  tabIndex={drawerOpen ? 0 : -1}
                  onClick={closeDrawer}
                  key={action.label}
                >
                  {action.label}<span aria-hidden="true">→</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
