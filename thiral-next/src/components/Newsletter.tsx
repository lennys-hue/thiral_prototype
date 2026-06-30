"use client";

import { useRef, useState, type FormEvent } from "react";
import { CONTACT_URL, newsletter } from "@/content/landing-copy";

type FormStatus = "idle" | "invalid" | "unavailable";

export default function Newsletter() {
  const [segment, setSegment] = useState<string>(newsletter.segments[0].id);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const emailRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

    if (!validEmail) {
      setStatus("invalid");
      emailRef.current?.focus();
      return;
    }

    // A real subscription needs an external newsletter provider/API endpoint.
    setStatus("unavailable");
  };

  return (
    <section className="section-block" id="newsletter" aria-labelledby="newsletter-heading">
      <div className="wrap">
        <div className="news reveal">
          <p className="eyebrow">{newsletter.eyebrow}</p>
          <h2
            className="display"
            id="newsletter-heading"
            style={{ fontSize: "clamp(24px,3.4vw,38px)", margin: "14px 0 6px" }}
          >
            {newsletter.title}
          </h2>
          <p className="lead">{newsletter.lead}</p>

          <fieldset className="seg">
            <legend className="sr-only">{newsletter.lead}</legend>
            {newsletter.segments.map((option) => (
              <label key={option.id}>
                <input
                  className="sr-only"
                  type="radio"
                  name="newsletter-segment"
                  value={option.id}
                  checked={option.id === segment}
                  onChange={() => setSegment(option.id)}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </fieldset>

          <form className="news-form" noValidate onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="newsletter-email">
              Email
            </label>
            <input
              ref={emailRef}
              id="newsletter-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              placeholder={newsletter.placeholder}
              value={email}
              aria-invalid={status === "invalid"}
              aria-describedby={status === "idle" ? undefined : "newsletter-status"}
              onChange={(event) => {
                setEmail(event.target.value);
                if (status !== "idle") setStatus("idle");
              }}
            />
            <button className="btn btn-primary" type="submit">
              {newsletter.submit} <span aria-hidden="true">→</span>
            </button>
          </form>

          {status === "invalid" ? (
            <p className="form-status error" id="newsletter-status" role="alert">
              Συμπληρώστε μια έγκυρη διεύθυνση email.
            </p>
          ) : null}
          {status === "unavailable" ? (
            <p className="form-status" id="newsletter-status" role="status">
              Η online εγγραφή δεν είναι ακόμη διαθέσιμη. Μπορείτε να{" "}
              <a href={CONTACT_URL}>επικοινωνήσετε με την ομάδα μας</a>.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
