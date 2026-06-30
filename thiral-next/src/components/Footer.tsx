import Image from "next/image";
import { CONFIGURATOR_URL, footer } from "@/content/landing-copy";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Image
              src="/logos/thiral-logo-white.webp"
              alt="THIRAL"
              width={104}
              height={26}
              sizes="104px"
              style={{ height: 26, width: "auto" }}
            />
            <p className="lead" style={{ fontSize: 14 }}>
              {footer.tagline}
            </p>
          </div>
          {footer.columns.map((col) => (
            <div key={col.heading}>
              <h2>{col.heading}</h2>
              <ul>
                {col.items.map((item) => {
                  const newTab = item.href === CONFIGURATOR_URL;
                  return (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        {...(newTab
                          ? { target: "_blank", rel: "noopener noreferrer" }
                          : {})}
                        aria-label={newTab ? `${item.label} (ανοίγει σε νέα καρτέλα)` : undefined}
                      >
                        {item.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div className="foot-bottom">
          <span>
            © {year} {footer.copyright}
          </span>
          <span>{footer.disclaimer}</span>
        </div>
      </div>
    </footer>
  );
}
