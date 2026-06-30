import {
  BECOME_PARTNER_URL,
  CONFIGURATOR_URL,
  CONTACT_URL,
  DOORS_URL,
  DOWNLOADS_URL,
  NEWS_URL,
  PAINTING_URL,
  PANELS_URL,
  PARTNER_URL,
  PROFILE_URL,
  SCREENS_URL,
} from "@/content/landing-copy";

export type MegaMenuLink = {
  label: string;
  href: string;
};

export type MegaMenuGroup = {
  heading: string;
  description?: string;
  links: MegaMenuLink[];
};

export type MegaMenuSection = {
  id: string;
  label: string;
  eyebrow: string;
  intro: string;
  groups: MegaMenuGroup[];
  cta: {
    label: string;
    description: string;
    href: string;
  };
};

const links = (labels: string[], href: string): MegaMenuLink[] =>
  labels.map((label) => ({ label, href }));

export const megaMenu: MegaMenuSection[] = [
  {
    id: "products",
    label: "Προϊόντα",
    eyebrow: "Συστήματα εισόδου",
    intro: "Πόρτες, πάνελ και σήτες με κοινή αρχιτεκτονική λογική και κατασκευαστική συνέπεια.",
    groups: [
      {
        heading: "Πόρτες Εισόδου",
        description: "Σειρές για κατοικίες, μεγάλα ανοίγματα και ξενοδοχειακά έργα.",
        links: links(
          ["Exclusive", "Exclusive Design", "Exclusive Plus", "Classic", "Elite Pivot", "XENIOS Hotel"],
          DOORS_URL,
        ),
      },
      {
        heading: "Πάνελ Αλουμινίου",
        description: "Επιφάνειες και κατασκευές για διαφορετικές τεχνικές απαιτήσεις.",
        links: links(
          ["Exclusive", "Πρεσσαριστά", "Classic", "Inox", "Θωράκισης", "Επίπεδα", "Renolit"],
          PANELS_URL,
        ),
      },
      {
        heading: "Σήτες",
        description: "Διακριτικές λύσεις προστασίας για κάθε τύπο ανοίγματος.",
        links: links(
          ["Κάθετες", "Οριζόντιες", "Συρόμενες", "Ανοιγόμενες", "Πλισέ", "Smart 22"],
          SCREENS_URL,
        ),
      },
      {
        heading: "Αξεσουάρ & Επιλογές",
        description: "Οι λεπτομέρειες που ολοκληρώνουν την είσοδο.",
        links: links(["Λαβές", "Κλειδαριές", "Υαλοπίνακες", "Χρώματα / Υφές"], DOORS_URL),
      },
    ],
    cta: {
      label: "Βρείτε την ιδανική πόρτα",
      description: "Εξερευνήστε σχέδια, χρώματα και επιλογές στον configurator.",
      href: CONFIGURATOR_URL,
    },
  },
  {
    id: "homeowners",
    label: "Ιδιώτες",
    eyebrow: "Απόφαση με σιγουριά",
    intro: "Από την πρώτη έμπνευση μέχρι την επιλογή συνεργάτη και την τελική προσφορά.",
    groups: [
      {
        heading: "Επιλογή & Σχεδιασμός",
        links: [
          { label: "Οδηγός Επιλογής Πόρτας", href: "#faq" },
          { label: "Configurator", href: CONFIGURATOR_URL },
          { label: "Στυλ & Έμπνευση", href: "#series" },
          { label: "Έργα / Κατοικίες", href: NEWS_URL },
        ],
      },
      {
        heading: "Υποστήριξη",
        links: [
          { label: "Συχνές Ερωτήσεις", href: "#faq" },
          { label: "Εγγύηση & After Sales", href: CONTACT_URL },
          { label: "Βρες Συνεργάτη", href: PARTNER_URL },
        ],
      },
    ],
    cta: {
      label: "Βρείτε συνεργάτη κοντά σας",
      description: "Συνδεθείτε με το δίκτυο συνεργατών της THIRAL στην περιοχή σας.",
      href: PARTNER_URL,
    },
  },
  {
    id: "professionals",
    label: "Επαγγελματίες",
    eyebrow: "Professional resources",
    intro: "Τεκμηρίωση, εργαλεία και υποστήριξη για προδιαγραφή, πώληση και υλοποίηση έργων.",
    groups: [
      {
        heading: "Architects Hub",
        description: "Υλικό προδιαγραφής για αρχιτέκτονες και μελετητές.",
        links: links(["BIM / CAD", "Tech Sheets", "Πιστοποιήσεις", "Λεπτομέρειες / Τομές", "Υλικά / Χρώματα"], DOWNLOADS_URL),
      },
      {
        heading: "Dealers / Κατασκευαστές",
        description: "Εργαλεία ανάπτυξης για το δίκτυο συνεργατών.",
        links: [
          { label: "Partner Program", href: BECOME_PARTNER_URL },
          { label: "Γίνε Συνεργάτης", href: BECOME_PARTNER_URL },
          { label: "Marketing Assets", href: DOWNLOADS_URL },
          { label: "Εκπαίδευση", href: CONTACT_URL },
          { label: "Partner Login", href: CONTACT_URL },
        ],
      },
      {
        heading: "Ξενοδοχεία / Developers",
        description: "Στοχευμένες λύσεις για hospitality και σύνθετα έργα.",
        links: [
          { label: "XENIOS Solutions", href: DOORS_URL },
          { label: "Project Consultation", href: CONTACT_URL },
          { label: "Case Studies", href: NEWS_URL },
          { label: "Request Specification", href: CONTACT_URL },
        ],
      },
    ],
    cta: {
      label: "Κατεβάστε Tech Pack",
      description: "Βρείτε τεχνικά έντυπα και διαθέσιμο υλικό προδιαγραφών.",
      href: DOWNLOADS_URL,
    },
  },
  {
    id: "inspiration",
    label: "Έμπνευση & Γνώση",
    eyebrow: "Door Bespoke",
    intro: "Ιδέες, τεχνική γνώση και πραγματικά έργα γύρω από τη σύγχρονη είσοδο.",
    groups: [
      {
        heading: "Door Bespoke Blog",
        links: links(["Design", "Engineering Proof", "Project Stories", "How-to / Specs"], NEWS_URL),
      },
      {
        heading: "Ιστορίες & Ενημέρωση",
        links: links(["Case Studies", "Νέα / PR", "Video Hub"], NEWS_URL),
      },
    ],
    cta: {
      label: "Δείτε το Door Bespoke Blog",
      description: "Ανακαλύψτε design stories, τεχνολογία και εφαρμογές έργων.",
      href: NEWS_URL,
    },
  },
  {
    id: "company",
    label: "Η THIRAL",
    eyebrow: "Ποιοι είμαστε",
    intro: "Σχεδιασμός, παραγωγή και ποιότητα με επίκεντρο τη σύγχρονη αρχιτεκτονική είσοδο.",
    groups: [
      {
        heading: "Εταιρεία",
        links: links(["Εταιρικό Προφίλ", "Ιστορία", "Εγκαταστάσεις", "Παραγωγή", "Καινοτομία"], PROFILE_URL),
      },
      {
        heading: "Αρχές & Δυνατότητες",
        links: [
          ...links(["Ποιότητα", "Βιωσιμότητα"], PROFILE_URL),
          { label: "Ηλεκτροστατική Βαφή", href: PAINTING_URL },
          { label: "Καριέρα", href: CONTACT_URL },
        ],
      },
    ],
    cta: {
      label: "Γνωρίστε τη THIRAL",
      description: "Δείτε την εταιρεία, τη φιλοσοφία και τις παραγωγικές δυνατότητές μας.",
      href: PROFILE_URL,
    },
  },
  {
    id: "support",
    label: "Υποστήριξη & Πόροι",
    eyebrow: "Στο σωστό αρχείο, γρήγορα",
    intro: "Κατάλογοι, τεχνικό υλικό και υποστήριξη πριν και μετά την επιλογή.",
    groups: [
      {
        heading: "Αρχεία & Πληροφορίες",
        links: [
          ...links(["Κατάλογοι", "Downloads"], DOWNLOADS_URL),
          { label: "FAQ", href: "#faq" },
          { label: "Warranty", href: CONTACT_URL },
        ],
      },
      {
        heading: "Άμεση Υποστήριξη",
        links: [
          { label: "Τεχνική Υποστήριξη", href: CONTACT_URL },
          { label: "Επικοινωνία", href: CONTACT_URL },
          { label: "Χάρτης Συνεργατών", href: PARTNER_URL },
        ],
      },
    ],
    cta: {
      label: "Ανοίξτε τα Downloads",
      description: "Όλο το διαθέσιμο ενημερωτικό και τεχνικό υλικό σε ένα σημείο.",
      href: DOWNLOADS_URL,
    },
  },
  {
    id: "contact",
    label: "Επικοινωνία",
    eyebrow: "Ας μιλήσουμε",
    intro: "Επιλέξτε τον πιο άμεσο δρόμο ανάλογα με το έργο και τον ρόλο σας.",
    groups: [
      {
        heading: "Ξεκινήστε εδώ",
        links: [
          { label: "Ζητήστε Προσφορά", href: CONTACT_URL },
          { label: "Book Consultation", href: CONTACT_URL },
          { label: "Request Tech Pack", href: DOWNLOADS_URL },
        ],
      },
      {
        heading: "Δίκτυο & Ενημέρωση",
        links: [
          { label: "Find a Partner", href: PARTNER_URL },
          { label: "Download Catalogue", href: DOWNLOADS_URL },
          { label: "Newsletter Signup", href: "#newsletter" },
        ],
      },
    ],
    cta: {
      label: "Μιλήστε με την ομάδα μας",
      description: "Στείλτε μας τα βασικά στοιχεία του έργου σας για μια στοχευμένη πρώτη συζήτηση.",
      href: CONTACT_URL,
    },
  },
];

export const mobileMenuActions = [
  { label: "Σχεδιάστε την πόρτα σας", href: CONFIGURATOR_URL },
  { label: "Βρείτε συνεργάτη", href: PARTNER_URL },
] as const;
