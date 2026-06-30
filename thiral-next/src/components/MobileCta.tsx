import { mobileCta, CONFIGURATOR_URL, PARTNER_URL } from "@/content/landing-copy";

export default function MobileCta() {
  return (
    <nav className="mobile-cta" aria-label="Γρήγορες ενέργειες">
      <a href={PARTNER_URL}>{mobileCta.partner}</a>
      <a
        className="p"
        href={CONFIGURATOR_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${mobileCta.primary} (ανοίγει σε νέα καρτέλα)`}
      >
        {mobileCta.primary} →
      </a>
    </nav>
  );
}
