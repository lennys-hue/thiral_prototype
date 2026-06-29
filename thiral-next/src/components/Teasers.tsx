import { teasers } from "@/content/landing-copy";

export default function Teasers() {
  return (
    <section className="section-block">
      <div className="wrap">
        <div className="teasers">
          {teasers.map((teaser) => (
            <a className="teaser reveal" href="#" key={teaser.k}>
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
