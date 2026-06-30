import Image from "next/image";
import { hero, CONFIGURATOR_URL, PARTNER_URL } from "@/content/landing-copy";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <Image
        className="hero-bg"
        src="/images/hero-door.webp"
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        aria-hidden="true"
      />
      <div className="hero-photo" aria-hidden="true" />
      <div className="wrap hero-inner">
        <p className="eyebrow" style={{ marginBottom: 24 }}>
          {hero.eyebrow}
        </p>
        <h1 className="display">
          {hero.titleLine1}
          <br />
          {hero.titleLine2Pre}
          <span className="o">{hero.titleAccent}</span>
        </h1>
        <p className="sub">{hero.sub}</p>
        <div className="hero-ctas">
          <a
            className="btn btn-primary"
            href={CONFIGURATOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${hero.ctaPrimary} (ανοίγει σε νέα καρτέλα)`}
          >
            {hero.ctaPrimary} <span aria-hidden="true">→</span>
          </a>
          <a className="btn btn-ghost" href={PARTNER_URL}>
            {hero.ctaGhost}
          </a>
        </div>
        <p className="microcopy">{hero.microcopy}</p>
      </div>
      <div className="scroll-hint" aria-hidden="true">
        SCROLL ↓
      </div>
    </section>
  );
}
