import { trustItems, certs } from "@/content/landing-copy";

export function TrustBar() {
  return (
    <div className="trust">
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
    </div>
  );
}

export function Certifications() {
  return (
    <div className="certs">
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
    </div>
  );
}
