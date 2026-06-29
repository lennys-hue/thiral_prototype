"use client";

import { useState } from "react";
import { newsletter } from "@/content/landing-copy";

export default function Newsletter() {
  const [segment, setSegment] = useState<string>(newsletter.segments[0].id);

  return (
    <section className="section-block">
      <div className="wrap">
        <div className="news reveal">
          <p className="eyebrow">{newsletter.eyebrow}</p>
          <h2
            className="display"
            style={{ fontSize: "clamp(24px,3.4vw,38px)", margin: "14px 0 6px" }}
          >
            {newsletter.title}
          </h2>
          <p className="lead">{newsletter.lead}</p>

          <div className="seg" role="group" aria-label={newsletter.lead}>
            {newsletter.segments.map((seg) => (
              <button
                key={seg.id}
                className={seg.id === segment ? "on" : undefined}
                aria-pressed={seg.id === segment}
                onClick={() => setSegment(seg.id)}
              >
                {seg.label}
              </button>
            ))}
          </div>

          {/* TODO: wire to a server-side route handler that accepts { email, segment }. */}
          <div className="news-form">
            <input
              type="email"
              placeholder={newsletter.placeholder}
              aria-label="Email"
            />
            <a className="btn btn-primary" href="#">
              {newsletter.submit} <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
