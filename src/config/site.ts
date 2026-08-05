export const siteConfig = {
  name: "WECARE 2027",
  title: "WECARE 2027 — International Conference on Water, Environment, Circular Economy, Adaptation, Restoration & Ecology",
  description: "Official website for WECARE 2027, an international academic conference hosted by Thapar Institute of Engineering and Technology (TIET), Patiala, Punjab, India on 25–26 March 2027.",
  url: "https://wecare2027.thapar.edu",
  ogImage: "https://wecare2027.thapar.edu/opengraph-image",
  locale: "en_US",
  twitterHandle: "@ThaparInstitute", // TODO: confirm official conference/TIET handle
  keywords: [
    "WECARE 2027",
    "water environment conference",
    "circular economy conference",
    "climate adaptation conference",
    "ecological restoration",
    "ecology conference India",
    "Thapar Institute conference",
    "TIET Patiala",
    "Patiala conference 2027",
    "sustainability conference",
  ],
  conference: {
    title: "WECARE 2027",
    fullTitle: "Water, Environment, Circular Economy, Adaptation, Restoration & Ecology",
    dates: "25–26 March 2027",
    // Single source of truth for the live countdown (Hero) and Event JSON-LD.
    startDateTime: "2027-03-25T09:00:00+05:30",
    endDate: "2027-03-26", // TODO: confirm exact end date/time with organizing committee
    durationDays: 2,
    venue: "Thapar Institute of Engineering and Technology (TIET), Patiala, Punjab, India",
    venueShort: "TIET, Patiala",
    host: "Thapar Institute of Engineering and Technology (TIET)",
    hostLocation: "Patiala, Punjab, India",
    submissionSystem: "TODO: Confirm submission system (CMT/EasyChair/Custom)",
    submissionUrl: "TODO: Add final submission portal URL",
    contactEmail: "wecare2027@thapar.edu",
    contactPhone: "TODO: Add official conference contact phone number",
  },
  links: {
    tiet: "https://www.thapar.edu",
  },
};

export type SiteConfig = typeof siteConfig;
