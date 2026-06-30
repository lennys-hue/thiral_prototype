import { trustItems, certs } from "@/content/landing-copy";

export function TrustBar() {
  return (
    <section className="trust" aria-label="THIRAL σε αριθμούς">
      <div className="wrap">
        <div className="trust-grid">
          {trustItems.map((item) => (
            <div className="trust-item" key={item.l}>
              <div className="n">{item.n}</div>
              <div className="l">{item.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Certifications() {
  return (
    <section className="certs" aria-label={certs.label}>
      <div className="wrap cert-row">
        <span className="cert-label">{certs.label}</span>
        <div className="cert-marks">
          {certs.marks.map((mark) => (
            <span className="cert" key={mark}>
              {mark}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
