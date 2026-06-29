import type { Metadata } from "next";
import { inter, spaceGrotesk } from "./fonts";
import "./globals.css";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://thiral.gr";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "THIRAL — Premium πόρτες αλουμινίου | Σχεδιασμός, καινοτομία, αντοχή",
  description:
    "THIRAL: Ελληνική κατασκευή premium πορτών αλουμινίου, συνεπίπεδων πορτών, πάνελ και σητών. Ασφάλεια, ενεργειακή απόδοση και αρχιτεκτονικός σχεδιασμός σε ένα σύστημα εισόδου.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "THIRAL — Premium πόρτες αλουμινίου",
    description:
      "Ελληνική κατασκευή premium πορτών αλουμινίου, πάνελ και σητών. Ασφάλεια, ενεργειακή απόδοση και αρχιτεκτονικός σχεδιασμός.",
    type: "website",
    locale: "el_GR",
    url: SITE_URL,
    siteName: "THIRAL",
  },
  twitter: {
    card: "summary_large_image",
    title: "THIRAL — Premium πόρτες αλουμινίου",
    description:
      "Ελληνική κατασκευή premium πορτών αλουμινίου, πάνελ και σητών.",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "THIRAL",
  slogan: "Quality Products",
  description: "Ελληνική κατασκευή premium πορτών αλουμινίου, πάνελ και σητών.",
  areaServed: "International",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="el" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
