import { pillars } from "@/content/landing-copy";

export default function Pillars() {
  return (
    <section className="section-block">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow muted">{pillars.eyebrow}</p>
          <h2 className="display">{pillars.title}</h2>
        </div>
        <div className="pillars reveal">
          {pillars.items.map((item) => (
            <div className="pillar" key={item.k}>
              <div className="k">{item.k}</div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
