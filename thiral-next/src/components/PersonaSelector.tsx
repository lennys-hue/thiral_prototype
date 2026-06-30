"use client";

import { useState, type KeyboardEvent } from "react";
import { CONFIGURATOR_URL, persona } from "@/content/landing-copy";

export default function PersonaSelector() {
  const [active, setActive] = useState<string>(persona.items[0].id);
  const current =
    persona.items.find((p) => p.id === active) ?? persona.items[0];
  const isHome = current.id === "home";

  const selectTab = (id: string) => {
    setActive(id);
    document.getElementById(`persona-tab-${id}`)?.focus();
  };

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIndex = (index + 1) % persona.items.length;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIndex = (index - 1 + persona.items.length) % persona.items.length;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = persona.items.length - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      selectTab(persona.items[nextIndex].id);
    }
  };

  return (
    <section className="section-block" id="solutions" aria-labelledby="solutions-heading">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow muted">{persona.eyebrow}</p>
          <h2 className="display" id="solutions-heading">{persona.title}</h2>
        </div>

        <div className="persona-tabs reveal" role="tablist" aria-label={persona.title}>
          {persona.items.map((p, index) => (
            <button
              key={p.id}
              id={`persona-tab-${p.id}`}
              type="button"
              role="tab"
              aria-selected={p.id === active}
              aria-controls="persona-panel"
              tabIndex={p.id === active ? 0 : -1}
              className={`ptab${p.id === active ? " active" : ""}`}
              onClick={() => setActive(p.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {p.tab}
            </button>
          ))}
        </div>

        <div
          className="persona-panel reveal"
          id="persona-panel"
          role="tabpanel"
          aria-labelledby={`persona-tab-${active}`}
          tabIndex={0}
        >
          <div>
            <p className="label">{current.label}</p>
            <h3 className="who">{current.who}</h3>
            <p className="pain">{current.pain}</p>
          </div>
          <a
            className="btn btn-primary"
            href={current.href}
            {...(isHome
              ? { target: "_blank", rel: "noopener noreferrer" }
              : {})}
            aria-label={
              current.href === CONFIGURATOR_URL
                ? `${current.cta} (ανοίγει σε νέα καρτέλα)`
                : undefined
            }
          >
            {current.cta} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
