import { finalCta, CONFIGURATOR_URL, CONTACT_URL } from "@/content/landing-copy";

export default function FinalCta() {
  return (
    <section className="finalcta" id="contact">
      <div className="wrap">
        <h2 className="display reveal">{finalCta.title}</h2>
        <div
          className="hero-ctas reveal"
          style={{ justifyContent: "center" }}
        >
          <a
            className="btn btn-primary"
            href={CONFIGURATOR_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${finalCta.ctaPrimary} (ανοίγει σε νέα καρτέλα)`}
          >
            {finalCta.ctaPrimary} <span aria-hidden="true">→</span>
          </a>
          <a className="btn btn-ghost" href={CONTACT_URL}>
            {finalCta.ctaGhost}
          </a>
        </div>
      </div>
    </section>
  );
}
