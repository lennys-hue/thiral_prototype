"use client";

import { useState } from "react";
import { persona } from "@/content/landing-copy";

export default function PersonaSelector() {
  const [active, setActive] = useState<string>(persona.items[0].id);
  const current =
    persona.items.find((p) => p.id === active) ?? persona.items[0];
  const isHome = current.id === "home";

  return (
    <section className="section-block">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow muted">{persona.eyebrow}</p>
          <h2 className="display">{persona.title}</h2>
        </div>

        <div className="persona-tabs reveal" role="tablist" aria-label={persona.title}>
          {persona.items.map((p) => (
            <button
              key={p.id}
              role="tab"
              aria-selected={p.id === active}
              className={`ptab${p.id === active ? " active" : ""}`}
              onClick={() => setActive(p.id)}
            >
              {p.tab}
            </button>
          ))}
        </div>

        <div className="persona-panel reveal">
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
          >
            {current.cta} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
