/** The one public address of this site. Used for canonical URLs, social
 *  tags, structured data, sitemap.xml, robots.txt and llms.txt.
 *  Never point this at another domain. */
export const SITE_URL = "https://acetheacademia.org";

const WHATSAPP_NUMBER = "27739298456";

/** Builds a wa.me link that opens WhatsApp with a pre-filled message. */
export const whatsappLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/**
 * Pre-filled WhatsApp messages, one per purpose. Bootcamp registration is NOT
 * done over WhatsApp: it happens on the bootcamp platform (links.bootcamps).
 */
export const whatsappMessages = {
  general: "Hi Ace the Academia, I'd like to make an enquiry.",
  tutoring: [
    "Hi Ace the Academia, I'd like to register for tutoring.",
    "",
    "Name:",
    "Grade, or university and year of study:",
    "Subject or module code:",
    "Topic, test, exam or assignment:",
    "One-on-one or group classes:",
    "Weekdays or weekends:",
  ].join("\n"),
  organisation: [
    "Hi Ace the Academia, I'm enquiring about training for a school or organisation.",
    "",
    "Name:",
    "School or organisation:",
    "What we're looking for:",
    "Approximate number of learners or staff:",
  ].join("\n"),
  bootcampQuestion: "Hi Ace the Academia, I have a question about your bootcamps.",
  edtech: [
    "Hi Ace the Academia, I'm interested in your educational technology work.",
    "",
    "Name:",
    "School, organisation or role:",
    "What I'd like to know or try:",
  ].join("\n"),
};

export const links = {
  linkedin: "https://www.linkedin.com/company/ace-the-academia/",
  whatsapp: whatsappLink(whatsappMessages.general),
  whatsappNumber: WHATSAPP_NUMBER,
  email: "info@acetheacademia.org",
  phone: "073 929 8456",
  phoneHref: "tel:+27739298456",
  // Bootcamp platform (Bootcamp-Organiser): listings, registration and
  // certificate verification all live there. It is the only place where
  // people register for bootcamps.
  bootcamps: "https://bootcamps.acetheacademia.org",
  verifyCertificate: "https://bootcamps.acetheacademia.org/verify",
  // Sister company for business automation and software (referral only).
  acesoftwares: "https://acesoftwares.tech/",
};

// Bootcamp platform API settings (from Arehone's bootcamp platform integration).
// src/lib/bootcampOrganizerClient.js reads the same VITE_BOOTCAMP_API_URL
// variable. Registration itself happens on the platform, not on this site.
export const bootcampOrganizerApi = {
  // Vite exposes VITE_* variables on import.meta.env (process.env does not
  // exist in the browser).
  baseUrl: import.meta.env.VITE_BOOTCAMP_API_URL || "https://bootcamps.acetheacademia.org",
  discoverEndpoint: "/api/v1/discover",
  registerEndpoint: "/api/v1/discover/:slug/register",
  healthEndpoint: "/health",
};

export const company = {
  name: "Ace the Academia",
  // [Registered legal name to be confirmed.] Until then the trading name is
  // used, never "Ace Group of Companies".
  legalName: "Ace the Academia",
  location: "South Africa",
  established: "2022",
  tagline: "Advancing education with Artificial Intelligence and Technology.",
};

/** Main menu, in order. */
export const navigation = [
  { label: "Tutoring", to: "/tutoring" },
  { label: "Bootcamps & Events", to: "/events" },
  { label: "EdTech", to: "/edtech" },
  { label: "For Organisations", to: "/for-organisations" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
];

/**
 * What we offer and where each area stands. Status kinds:
 * "open" (● available now), "dev" (○ in development), "muted" (details to come).
 * Keep these honest: only mark something "open" if people can sign up today.
 */
export const offers = [
  {
    key: "tutoring",
    title: "Tutoring",
    text: "Grade 11, Grade 12, matric upgrades and university. Group classes or one-on-one, online.",
    status: { kind: "open", label: "● Taking students" },
    to: "/tutoring",
  },
  {
    key: "bootcamps",
    title: "Bootcamps & short courses",
    text: "Live, practical programmes in AI, automation and programming. Dates and registration on our bootcamp platform.",
    status: { kind: "open", label: "● On our bootcamp platform" },
    to: "/events",
  },
  {
    key: "events",
    title: "Workshops & events",
    text: "Educational events and hands-on workshops. Dates are announced once confirmed.",
    status: { kind: "muted", label: "○ Details coming soon" },
    to: "/events#events",
  },
  {
    key: "organisations",
    title: "Training for organisations",
    text: "Workshops for learners, practical technology training for staff, and partnerships with schools and universities.",
    status: { kind: "open", label: "● Taking enquiries" },
    to: "/for-organisations",
  },
  {
    key: "edtech",
    title: "Educational technology",
    text: "Digital tools for practice, feedback and progress, built from what we see in our classes.",
    status: { kind: "dev", label: "○ In development" },
    to: "/edtech",
  },
];
