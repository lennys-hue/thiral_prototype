import { teasers } from "@/content/landing-copy";

export default function Teasers() {
  return (
    <section className="section-block" id="resources" aria-labelledby="resources-heading">
      <div className="wrap">
        <h2 className="sr-only" id="resources-heading">Πόροι και δίκτυο THIRAL</h2>
        <div className="teasers">
          {teasers.map((teaser) => (
            <a className="teaser reveal" href={teaser.href} key={teaser.k}>
              <div className="k">{teaser.k}</div>
              <h3>{teaser.title}</h3>
              <p>{teaser.desc}</p>
              <span className="go">
                {teaser.go} <span aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
