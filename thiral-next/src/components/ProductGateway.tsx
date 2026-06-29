import Image from "next/image";
import { gateway } from "@/content/landing-copy";

export default function ProductGateway() {
  return (
    <section className="section-block">
      <div className="wrap">
        <div className="section-head reveal">
          <p className="eyebrow muted">{gateway.eyebrow}</p>
          <h2 className="display">{gateway.title}</h2>
          <p className="lead">{gateway.lead}</p>
        </div>
        <div className="gateway">
          {gateway.cards.map((card) => (
            <a className="gcard reveal" href="#" key={card.title}>
              <div className="ph">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 880px) 100vw, 33vw"
                  style={{ objectFit: "cover" }}
                />
              </div>
              <div className="body">
                <h3>{card.title}</h3>
                <p>{card.desc}</p>
                <span className="go">
                  {card.go} <span aria-hidden="true">→</span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
