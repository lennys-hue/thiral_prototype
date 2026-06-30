// All landing-page content, extracted verbatim from the original THIRAL homepage.
// Centralized here so section components stay presentational.

export const CONFIGURATOR_URL = "https://thiral.door-konfigurator.com/gr";
export const CONTACT_URL = "https://thiral.gr/epikoinonia/";
export const PARTNER_URL = "https://thiral.gr/evresi-synergati/";
export const BECOME_PARTNER_URL = "https://thiral.gr/ginete-synergatis/";
export const DOWNLOADS_URL = "https://thiral.gr/downloads/";
export const NEWS_URL = "https://thiral.gr/nea/";
export const PROFILE_URL = "https://thiral.gr/etairiko-profil/";
export const PAINTING_URL = "https://thiral.gr/vafeio/";
export const DOORS_URL = "https://thiral.gr/proionta/portes-alouminiou/";
export const PANELS_URL = "https://thiral.gr/proionta/panel-alouminiou/";
export const SCREENS_URL = "https://thiral.gr/proionta/sites/";

export const nav = {
  productsLabel: "Προϊόντα",
  mega: [
    {
      heading: "Πόρτες Αλουμινίου",
      items: ["Exclusive", "Exclusive Design", "Classic Design", "Elite Pivot", "Xenios Hotel"].map(
        (label) => ({ label, href: DOORS_URL }),
      ),
    },
    {
      heading: "Πάνελ Αλουμινίου",
      items: ["Exclusive", "Πρεσσαριστά", "Inox", "Θωράκισης", "Renolit"].map(
        (label) => ({ label, href: PANELS_URL }),
      ),
    },
    {
      heading: "Σήτες",
      items: ["Κάθετες / Οριζόντιες", "Συρόμενες", "Πλισέ", "Smart 22"].map(
        (label) => ({ label, href: SCREENS_URL }),
      ),
    },
  ],
  links: [
    { label: "Εταιρεία", href: PROFILE_URL },
    { label: "Architects Hub", href: DOWNLOADS_URL },
    { label: "Door Bespoke", href: NEWS_URL },
    { label: "Δίκτυο", href: PARTNER_URL },
    { label: "Επικοινωνία", href: CONTACT_URL },
  ],
  languages: [
    { label: "GR", href: "https://thiral.gr/", current: true },
    { label: "EN", href: "https://thiral.gr/en/", current: false },
    { label: "DE", href: "https://www.thiral.de/", current: false },
    { label: "IT", href: "https://thiral-it.door-konfigurator.com/", current: false },
  ],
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
      href: DOORS_URL,
    },
    {
      image: "/images/cat-panels.webp",
      alt: "Πάνελ αλουμινίου THIRAL",
      title: "Πάνελ Αλουμινίου",
      desc: "Exclusive, πρεσσαριστά, inox, θωράκισης και Renolit — για κάθε αρχιτεκτονική.",
      go: "Δες τη σειρά",
      href: PANELS_URL,
    },
    {
      image: "/images/cat-screens.webp",
      alt: "Σήτες THIRAL",
      title: "Σήτες",
      desc: "Κλασικά και σύγχρονα συστήματα προστασίας με διακριτικό σχεδιασμό.",
      go: "Δες τη σειρά",
      href: SCREENS_URL,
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
      href: DOWNLOADS_URL,
    },
    {
      id: "developer",
      tab: "Developer / Εργολάβος",
      label: "Developer / Contractor",
      who: "Προβλέψιμο κόστος. Προβλέψιμος χρόνος.",
      pain: "Σταθερό κόστος, σίγουρη παράδοση και μειωμένο ρίσκο έργου, από την προσφορά μέχρι την εγκατάσταση.",
      cta: "Στείλε στοιχεία έργου",
      href: CONTACT_URL,
    },
    {
      id: "hotel",
      tab: "Ξενοδόχος",
      label: "Hotel Owner / Developer",
      who: "Πόρτες που αντέχουν τη φιλοξενία.",
      pain: "Ανθεκτικές, ηχομονωμένες πόρτες έτοιμες για ξενοδοχειακή χρήση και smart access.",
      cta: "Δες τη σειρά Xenios",
      href: DOORS_URL,
    },
    {
      id: "dealer",
      tab: "Συνεργάτης",
      label: "Dealer / Partner",
      who: "Πούλα με στήριξη, όχι μόνος.",
      pain: "Υποστήριξη leads, εργαλεία πώλησης και αξιόπιστη τροφοδοσία για να μεγαλώσεις.",
      cta: "Γίνε συνεργάτης",
      href: BECOME_PARTNER_URL,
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
    href: DOWNLOADS_URL,
  },
  {
    k: "Door Bespoke",
    title: "Δεν είναι ένα ακόμα blog για πόρτες.",
    desc: "Ένας χώρος γνώσης, αισθητικής και αποφάσεων — design guides, engineering proof και project stories.",
    go: "Διάβασε",
    href: NEWS_URL,
  },
  {
    k: "Δίκτυο Συνεργατών",
    title: "Από την ιδέα στην εγκατάσταση.",
    desc: "Πιστοποιημένοι συνεργάτες που υποστηρίζουν επαγγελματίες και ιδιώτες σε κάθε βήμα.",
    go: "Βρες συνεργάτη",
    href: PARTNER_URL,
  },
] as const;

export type FaqItem = {
  question: string;
  answer: string;
};

export const faq = {
  eyebrow: "Συχνές ερωτήσεις",
  title: "Όσα χρειάζεται να γνωρίζετε πριν επιλέξετε είσοδο.",
  lead: "Συγκεντρώσαμε τις βασικές απαντήσεις για πόρτες αλουμινίου, θερμομόνωση, ασφάλεια, pivot συστήματα, κόστος και διαδικασία προσφοράς.",
  items: [
    {
      question: "Τι πρέπει να προσέξω πριν επιλέξω πόρτα εισόδου;",
      answer:
        "Η σωστή πόρτα εισόδου δεν επιλέγεται μόνο με βάση το σχέδιο. Πρέπει να αξιολογήσετε την ασφάλεια, τη θερμομόνωση, τη στεγανότητα, την αντοχή στον χρόνο, το υλικό, την ποιότητα κατασκευής και τη σωστή εγκατάσταση.",
    },
    {
      question: "Γιατί να επιλέξω πόρτα αλουμινίου;",
      answer:
        "Το αλουμίνιο προσφέρει υψηλή αντοχή, σταθερότητα, χαμηλές ανάγκες συντήρησης και μεγάλη ελευθερία στον σχεδιασμό. Είναι ιδανικό για εισόδους που χρειάζονται ασφάλεια, διάρκεια και σύγχρονη αρχιτεκτονική αισθητική.",
    },
    {
      question: "Τι σημαίνει θερμομόνωση σε μια πόρτα εισόδου;",
      answer:
        "Θερμομόνωση σημαίνει ότι η πόρτα βοηθά στη μείωση των θερμικών απωλειών από τον χώρο. Η απόδοση επηρεάζεται από το σύστημα, τη θερμοδιακοπή, τα υλικά, την υάλωση, τα λάστιχα στεγάνωσης και την ποιότητα τοποθέτησης.",
    },
    {
      question: "Τι είναι ο συντελεστής Uw;",
      answer:
        "Ο συντελεστής Uw δείχνει τη θερμοπερατότητα ολόκληρης της πόρτας. Όσο χαμηλότερη είναι η τιμή Uw, τόσο καλύτερη είναι η θερμομονωτική απόδοση της κατασκευής.",
    },
    {
      question: "Τι σημαίνει RC2 ή RC3 στην ασφάλεια μιας πόρτας;",
      answer:
        "Οι κατηγορίες RC δείχνουν την πιστοποιημένη αντίσταση μιας πόρτας απέναντι σε προσπάθεια διάρρηξης. Η τελική ασφάλεια εξαρτάται από το σύστημα, την κλειδαριά, τα εξαρτήματα και τη σωστή εγκατάσταση.",
    },
    {
      question: "Είναι οι πόρτες αλουμινίου κατάλληλες για παραθαλάσσιες περιοχές;",
      answer:
        "Ναι, αρκεί να επιλεγεί το κατάλληλο φινίρισμα και να τηρούνται οι βασικές οδηγίες φροντίδας. Σε περιοχές με υγρασία ή αλάτι, η ποιότητα της βαφής και ο τακτικός καθαρισμός παίζουν σημαντικό ρόλο στη διάρκεια ζωής της πόρτας.",
    },
    {
      question: "Τι είναι η pivot πόρτα;",
      answer:
        "Η pivot πόρτα ανοίγει γύρω από έναν ειδικό άξονα περιστροφής, αντί για τους κλασικούς μεντεσέδες. Είναι μια premium λύση για μεγάλες εισόδους και αρχιτεκτονικά έργα όπου η πόρτα λειτουργεί ως κεντρικό στοιχείο του design.",
    },
    {
      question: "Μπορώ να σχεδιάσω την πόρτα μου πριν ζητήσω προσφορά;",
      answer:
        "Ναι. Μέσα από τον configurator μπορείτε να εξερευνήσετε σχέδια, χρώματα, υφές και βασικές επιλογές, ώστε να αποκτήσετε πιο καθαρή εικόνα πριν επικοινωνήσετε με συνεργάτη ή ζητήσετε προσφορά.",
    },
    {
      question: "Πόσο κοστίζει μια πόρτα αλουμινίου;",
      answer:
        "Το κόστος εξαρτάται από τη σειρά, τις διαστάσεις, το επίπεδο ασφάλειας και θερμομόνωσης, το φινίρισμα, τα εξαρτήματα, την υάλωση και τις ειδικές απαιτήσεις του έργου. Για σωστή εκτίμηση, χρειάζεται συγκεκριμένη διαμόρφωση.",
    },
    {
      question: "Πώς μπορώ να πάρω προσφορά για πόρτα THIRAL;",
      answer:
        "Μπορείτε να ξεκινήσετε από τον configurator ή τη φόρμα επικοινωνίας. Όσο περισσότερα στοιχεία δώσετε —όπως διαστάσεις, περιοχή, τύπο έργου, σχέδιο ή φωτογραφίες— τόσο πιο άμεσα και σωστά μπορεί να προχωρήσει η πρώτη εκτίμηση.",
    },
  ] as FaqItem[],
  cta: {
    title: "Δεν βρήκατε αυτό που ψάχνετε;",
    copy: "Ξεκινήστε από τον configurator ή επικοινωνήστε με την ομάδα μας για την κατάλληλη λύση.",
    primary: "Σχεδιάστε την πόρτα σας",
    secondary: "Επικοινωνήστε μαζί μας",
  },
} as const;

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
        { label: "Πόρτες Αλουμινίου", href: DOORS_URL },
        { label: "Πάνελ", href: PANELS_URL },
        { label: "Σήτες", href: SCREENS_URL },
        { label: "Configurator", href: CONFIGURATOR_URL },
      ],
    },
    {
      heading: "Για επαγγελματίες",
      items: [
        { label: "Architects Hub", href: DOWNLOADS_URL },
        { label: "Γίνε συνεργάτης", href: BECOME_PARTNER_URL },
        { label: "Partner Kit", href: DOWNLOADS_URL },
        { label: "Catalogues", href: DOWNLOADS_URL },
      ],
    },
    {
      heading: "Εταιρεία",
      items: [
        { label: "Προφίλ", href: PROFILE_URL },
        { label: "Βαφείο", href: PAINTING_URL },
        { label: "News", href: NEWS_URL },
        { label: "Επικοινωνία", href: CONTACT_URL },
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
