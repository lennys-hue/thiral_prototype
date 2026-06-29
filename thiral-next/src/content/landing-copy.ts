// All landing-page content, extracted verbatim from the original THIRAL homepage.
// Centralized here so section components stay presentational.

export const CONFIGURATOR_URL = "https://thiral.door-konfigurator.com/gr";

export const nav = {
  productsLabel: "Προϊόντα",
  mega: [
    {
      heading: "Πόρτες Αλουμινίου",
      items: ["Exclusive", "Exclusive Design", "Classic Design", "Elite Pivot", "Xenios Hotel"],
    },
    {
      heading: "Πάνελ Αλουμινίου",
      items: ["Exclusive", "Πρεσσαριστά", "Inox", "Θωράκισης", "Renolit"],
    },
    {
      heading: "Σήτες",
      items: ["Κάθετες / Οριζόντιες", "Συρόμενες", "Πλισέ", "Smart 22"],
    },
  ],
  links: ["Εταιρεία", "Architects Hub", "Door Bespoke", "Δίκτυο", "Επικοινωνία"],
  languages: ["GR", "EN", "DE", "IT"],
} as const;

export const hero = {
  eyebrow: "Design · Innovation · Endurance",
  titleLine1: "Η είσοδος σε έναν",
  titleLine2Pre: "νέο ",
  titleAccent: "κόσμο.",
  sub: "Premium πόρτες αλουμινίου υψηλής αισθητικής, σχεδιασμένες για ασφάλεια, απόδοση και αντοχή στον χρόνο.",
  ctaPrimary: "Σχεδίασε την πόρτα σου",
  ctaGhost: "Βρες συνεργάτη",
  microcopy:
    "Από την αρχιτεκτονική ιδέα μέχρι την τελική εγκατάσταση, η THIRAL μειώνει το ρίσκο της επιλογής.",
} as const;

export const trustItems = [
  { n: "600+", l: "σχέδια πόρτας" },
  { n: "500+", l: "χρώματα & αποχρώσεις" },
  { n: "30+", l: "επιλογές τζαμιού" },
  { n: "30+", l: "αξεσουάρ & χειρολαβές" },
] as const;

export const certs = {
  label: "Πιστοποιημένη ποιότητα",
  // TODO: verify "33 χρόνια" and "25+ χώρες" against official company figures before publishing.
  marks: ["TÜV NORD", "ISO 9001:2008", "ift Rosenheim", "33 χρόνια εμπειρίας*", "25+ χώρες*"],
} as const;

export const gateway = {
  eyebrow: "Προϊόντα",
  title: "Τρεις κατηγορίες. Ένα πρότυπο ποιότητας.",
  lead: "Κάθε σύστημα THIRAL σχεδιάζεται, κατασκευάζεται και ελέγχεται με τον ίδιο γνώμονα: λιγότερο ρίσκο, περισσότερη σιγουριά.",
  cards: [
    {
      image: "/images/cat-doors.webp",
      alt: "Πόρτα εισόδου αλουμινίου THIRAL",
      title: "Πόρτες Αλουμινίου",
      desc: "Κεντρικές πόρτες εισόδου με αρχιτεκτονικό χαρακτήρα, ασφάλεια και θερμομόνωση.",
      go: "Δες τη σειρά",
    },
    {
      image: "/images/cat-panels.webp",
      alt: "Πάνελ αλουμινίου THIRAL",
      title: "Πάνελ Αλουμινίου",
      desc: "Exclusive, πρεσσαριστά, inox, θωράκισης και Renolit — για κάθε αρχιτεκτονική.",
      go: "Δες τη σειρά",
    },
    {
      image: "/images/cat-screens.webp",
      alt: "Σήτες THIRAL",
      title: "Σήτες",
      desc: "Κλασικά και σύγχρονα συστήματα προστασίας με διακριτικό σχεδιασμό.",
      go: "Δες τη σειρά",
    },
  ],
} as const;

export const pillars = {
  eyebrow: "Γιατί THIRAL",
  title: "Δεν πουλάμε απλώς πόρτες. Μειώνουμε το ρίσκο.",
  items: [
    {
      k: "01",
      title: "Σχεδιασμός",
      desc: "Καθαρές γραμμές, συνεπίπεδες όψεις και αρχιτεκτονική αισθητική που σέβεται το κτίριο.",
    },
    {
      k: "02",
      title: "Ασφάλεια",
      desc: "Συστήματα θωράκισης και κλειδαριές υψηλής απόδοσης για πραγματική ηρεμία.",
    },
    {
      k: "03",
      title: "Ενεργειακή απόδοση",
      desc: "Θερμοδιακοπή και μόνωση που περιορίζουν τις απώλειες και το κόστος χρήσης.",
    },
    {
      k: "04",
      title: "Αντοχή",
      desc: "Βαφείο και κατασκευαστικός έλεγχος που εξασφαλίζουν διάρκεια στον χρόνο.",
    },
  ],
} as const;

export type SeriesItem = {
  reverse: boolean;
  num: string;
  title: string;
  titleAccent?: string;
  tag: string;
  desc: string;
  chips: string[];
  image: string;
  alt: string;
};

export const series = {
  eyebrow: "Σειρές",
  title: "Έξι σειρές. Μία υπογραφή ποιότητας.",
  lead: "Από τη διαχρονική Classic μέχρι τη μονολιθική Elite Pivot Monolith — κάθε σειρά THIRAL απαντά σε διαφορετική ανάγκη, με το ίδιο πρότυπο κατασκευής.",
  ctaPrimary: "Σχεδίασε τη δική σου",
  items: [
    {
      reverse: false,
      num: "01 / Σειρές",
      title: "Classic",
      tag: "Για σπίτια με διαχρονικό χαρακτήρα.",
      desc: "Κλασική αισθητική, κομψές λεπτομέρειες και ποιότητα που αντέχει στον χρόνο.",
      chips: ["Διαχρονικό design", "Premium κατασκευή", "Ασφάλεια & αξιοπιστία"],
      image: "/images/series-01-classic.webp",
      alt: "Πόρτα αλουμινίου THIRAL σειρά Classic",
    },
    {
      reverse: true,
      num: "02 / Σειρές",
      title: "Exclusive",
      tag: "Για εισόδους με σύγχρονο χαρακτήρα.",
      desc: "Minimal αισθητική, καθαρές γραμμές και ποιότητα κατασκευής που αναβαθμίζει κάθε σύγχρονο χώρο.",
      chips: ["Minimal design", "Premium κατασκευή", "Ασφάλεια & αξιοπιστία"],
      image: "/images/series-02-exclusive.webp",
      alt: "Πόρτα αλουμινίου THIRAL σειρά Exclusive",
    },
    {
      reverse: false,
      num: "03 / Σειρές",
      title: "Exclusive Plus",
      titleAccent: "+",
      tag: "Η απόλυτη επιλογή σε design και τεχνολογία.",
      desc: "Minimal αισθητική, κορυφαία ενεργειακή απόδοση και μέγιστη ασφάλεια. Η σειρά Exclusive Plus επανεφευρίσκει την είσοδο του χώρου σας.",
      chips: ["Μέγιστη ασφάλεια — RC2 & RC3", "Uᵈ έως 0,77 W/m²K", "Premium flush design", "Απεριόριστες επιλογές"],
      image: "/images/series-03-exclusive-plus.webp",
      alt: "Πόρτα αλουμινίου THIRAL σειρά Exclusive Plus",
    },
    {
      reverse: true,
      num: "04 / Σειρές",
      title: "Elite Pivot",
      tag: "Για εισόδους που ξεχωρίζουν από την πρώτη ματιά.",
      desc: "Εντυπωσιακή κίνηση, καθαρές γραμμές και κορυφαία αισθητική. Η σειρά Elite Pivot μετατρέπει την είσοδο σε αρχιτεκτονική δήλωση, συνδυάζοντας minimal σχεδιασμό με premium κατασκευή.",
      chips: ["Pivot κίνηση", "Μεγάλα ανοίγματα", "Premium κατασκευή", "Αρχιτεκτονική ελευθερία"],
      image: "/images/series-04-elite-pivot.webp",
      alt: "Περιστροφική πόρτα THIRAL σειρά Elite Pivot",
    },
    {
      reverse: false,
      num: "05 / Σειρές",
      title: "Elite Pivot Monolith",
      tag: "Μονολιθική. Επιβλητική. Σχεδιασμένη να ξεχωρίζει.",
      desc: "Η απόλυτη έκφραση της αρχιτεκτονικής κομψότητας και της μηχανικής τελειότητας. Με σύστημα pivot και μονολιθική επιφάνεια από φυσικό μάρμαρο, δημιουργεί μια είσοδο που αφήνει εντύπωση — και διαρκεί στον χρόνο.",
      chips: ["Pivot system", "Monolith design — χωρίς ενώσεις", "EN 1627 — RC2"],
      image: "/images/series-05-monolith.webp",
      alt: "Μονολιθική περιστροφική πόρτα THIRAL Elite Pivot Monolith",
    },
    {
      reverse: true,
      num: "06 / Σειρές · Line for hoteliers",
      title: "Xenios",
      tag: "Η απόλυτη πρόταση για ξενοδοχεία.",
      desc: "Η σειρά Xenios 65 συνδυάζει minimal design με υψηλές επιδόσεις και αξιοπιστία. Ιδανική για ξενοδοχειακές μονάδες που απαιτούν αισθητική, ασφάλεια και αντοχή στον χρόνο.",
      chips: ["Ιδανική για ξενοδοχεία", "Ασφάλεια & αξιοπιστία", "Ενεργειακή απόδοση"],
      image: "/images/series-06-xenios.webp",
      alt: "Ξενοδοχειακή πόρτα THIRAL σειρά Xenios",
    },
  ] as SeriesItem[],
} as const;

export type Persona = {
  id: string;
  tab: string;
  label: string;
  who: string;
  pain: string;
  cta: string;
  href: string;
};

export const persona = {
  eyebrow: "Βρες τη λύση σου",
  title: "Βρες τη σωστή λύση για τον ρόλο σου.",
  items: [
    {
      id: "architect",
      tab: "Αρχιτέκτονας",
      label: "Architect / Specifier",
      who: "Χρειάζεσαι τεκμηρίωση, όχι υποσχέσεις.",
      pain: "Τεχνικά φύλλα, αρχεία CAD/BIM, πιστοποιήσεις και αξιόπιστοι χρόνοι παράδοσης — όλα σε ένα σημείο.",
      cta: "Μπες στο Architects Hub",
      href: "#",
    },
    {
      id: "developer",
      tab: "Developer / Εργολάβος",
      label: "Developer / Contractor",
      who: "Προβλέψιμο κόστος. Προβλέψιμος χρόνος.",
      pain: "Σταθερό κόστος, σίγουρη παράδοση και μειωμένο ρίσκο έργου, από την προσφορά μέχρι την εγκατάσταση.",
      cta: "Στείλε στοιχεία έργου",
      href: "#",
    },
    {
      id: "hotel",
      tab: "Ξενοδόχος",
      label: "Hotel Owner / Developer",
      who: "Πόρτες που αντέχουν τη φιλοξενία.",
      pain: "Ανθεκτικές, ηχομονωμένες πόρτες έτοιμες για ξενοδοχειακή χρήση και smart access.",
      cta: "Δες τη σειρά Xenios",
      href: "#",
    },
    {
      id: "dealer",
      tab: "Συνεργάτης",
      label: "Dealer / Partner",
      who: "Πούλα με στήριξη, όχι μόνος.",
      pain: "Υποστήριξη leads, εργαλεία πώλησης και αξιόπιστη τροφοδοσία για να μεγαλώσεις.",
      cta: "Γίνε συνεργάτης",
      href: "#",
    },
    {
      id: "home",
      tab: "Ιδιώτης",
      label: "Homeowner",
      who: "Ασφάλεια, σχεδιασμός, σιγουριά.",
      pain: "Θέλεις ασφάλεια, αισθητική και εμπιστοσύνη στο τελικό αποτέλεσμα — χωρίς εκπλήξεις.",
      cta: "Σχεδίασε την πόρτα σου",
      href: CONFIGURATOR_URL,
    },
  ] as Persona[],
} as const;

export const teasers = [
  {
    k: "Architects Hub",
    title: "Όλα τα τεχνικά στοιχεία σε ένα σημείο.",
    desc: "BIM, CAD, τεχνικά φύλλα και πιστοποιήσεις. Κατέβασε Tech Pack & λάβε spec + προσφορά σε 48 ώρες.",
    go: "Είσοδος στο Hub",
  },
  {
    k: "Door Bespoke",
    title: "Δεν είναι ένα ακόμα blog για πόρτες.",
    desc: "Ένας χώρος γνώσης, αισθητικής και αποφάσεων — design guides, engineering proof και project stories.",
    go: "Διάβασε",
  },
  {
    k: "Δίκτυο Συνεργατών",
    title: "Από την ιδέα στην εγκατάσταση.",
    desc: "Πιστοποιημένοι συνεργάτες που υποστηρίζουν επαγγελματίες και ιδιώτες σε κάθε βήμα.",
    go: "Βρες συνεργάτη",
  },
] as const;

export const newsletter = {
  eyebrow: "Newsletter",
  title: "Μείνε μπροστά στις επιλογές σου.",
  lead: "Επίλεξε προφίλ για να λαμβάνεις σχετικό περιεχόμενο.",
  segments: [
    { id: "idiotis", label: "Ιδιώτης" },
    { id: "epaggelmatias", label: "Επαγγελματίας" },
  ],
  placeholder: "Το email σου",
  submit: "Εγγραφή",
} as const;

export const finalCta = {
  title: "Μείωσε το ρίσκο της επιλογής σου. Ξεκίνα από την είσοδο.",
  ctaPrimary: "Σχεδίασε την πόρτα σου",
  ctaGhost: "Επικοινώνησε μαζί μας",
} as const;

export const footer = {
  tagline: "Premium συστήματα εισόδου αλουμινίου. Ελληνική κατασκευή, διεθνή πρότυπα.",
  columns: [
    {
      heading: "Προϊόντα",
      items: [
        { label: "Πόρτες Αλουμινίου", href: "#" },
        { label: "Πάνελ", href: "#" },
        { label: "Σήτες", href: "#" },
        { label: "Configurator", href: CONFIGURATOR_URL },
      ],
    },
    {
      heading: "Για επαγγελματίες",
      items: [
        { label: "Architects Hub", href: "#" },
        { label: "Γίνε συνεργάτης", href: "#" },
        { label: "Partner Kit", href: "#" },
        { label: "Catalogues", href: "#" },
      ],
    },
    {
      heading: "Εταιρεία",
      items: [
        { label: "Προφίλ", href: "#" },
        { label: "Βαφείο", href: "#" },
        { label: "News", href: "#" },
        { label: "Επικοινωνία", href: "#" },
      ],
    },
  ],
  copyright: "THIRAL — Quality Products.",
  disclaimer: "* Στοιχεία (33 χρόνια / 25+ χώρες) από το brief — επιβεβαιώστε πριν τη δημοσίευση.",
} as const;

export const mobileCta = {
  partner: "Συνεργάτης",
  primary: "Σχεδίασε την πόρτα",
} as const;
