import { series, CONFIGURATOR_URL } from "@/content/landing-copy";

export default function Series() {
  return (
    <section className="section-block" style={{ background: "var(--ink)" }} id="series">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow muted">{series.eyebrow}</p>
          <h2 className="display">{series.title}</h2>
          <p className="lead">{series.lead}</p>
        </div>

        <div className="series-list">
          {series.items.map((item) => (
            <article
              className={`srow reveal${item.reverse ? " reverse" : ""}`}
              key={item.num}
            >
              <div
                className="sphoto"
                role="img"
                aria-label={item.alt}
                style={{ backgroundImage: `url(${item.image})` }}
              />
              <div className="sinfo">
                <div className="snum">{item.num}</div>
                <h3 className="stitle">
                  {item.title}
                  {item.titleAccent ? (
                    <span className="accent">{item.titleAccent}</span>
                  ) : null}
                </h3>
                <p className="stag">{item.tag}</p>
                <p className="sdesc">{item.desc}</p>
                <ul className="schips">
                  {item.chips.map((chip) => (
                    <li key={chip}>{chip}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 48 }} className="reveal">
          <a
            className="btn btn-primary"
            href={CONFIGURATOR_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            {series.ctaPrimary} <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
