import { mobileCta, CONFIGURATOR_URL } from "@/content/landing-copy";

export default function MobileCta() {
  return (
    <div className="mobile-cta">
      <a href="#">{mobileCta.partner}</a>
      <a
        className="p"
        href={CONFIGURATOR_URL}
        target="_blank"
        rel="noopener noreferrer"
      >
        {mobileCta.primary} →
      </a>
    </div>
  );
}
