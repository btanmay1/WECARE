import { SponsorshipTier, Sponsor } from "@/types/sponsorship";

export const sponsorshipTiersData: SponsorshipTier[] = [
  {
    id: 1,
    name: "Platinum",
    price: "INR 3,00,000",
    benefits: [
      "Full registration for 5 delegates",
      "Company name & logo on all promotional material (proceedings, stationery, etc.)",
      "Full-page advertisement in the Session Proceedings",
      "Dedicated stall for showcasing products",
    ],
  },
  {
    id: 2,
    name: "Golden",
    price: "INR 2,00,000",
    benefits: [
      "Full registration for 3 delegates",
      "Company name & logo on all promotional material (proceedings, stationery, etc.)",
      "Half-page advertisement in the Session Proceedings",
      "Stall for showcasing products",
    ],
  },
  {
    id: 3,
    name: "Silver",
    price: "INR 1,00,000",
    benefits: [
      "Full registration for 2 delegates",
      "Company name & logo on all promotional material (proceedings, stationery, etc.)",
      "Advertisement in the Session Proceedings",
      "Stall for showcasing products",
    ],
  },
];

// Placeholder for confirmed sponsors to be rendered on the site
export const confirmedSponsorsData: Sponsor[] = [
  {
    id: 1,
    name: "TODO: Confirm Platinum Sponsors",
    tier: "Platinum",
    logo: "/images/sponsors/placeholder-platinum.svg",
  },
  {
    id: 2,
    name: "TODO: Confirm Golden Sponsors",
    tier: "Golden",
    logo: "/images/sponsors/placeholder-gold.svg",
  },
  {
    id: 3,
    name: "TODO: Confirm Silver Sponsors",
    tier: "Silver",
    logo: "/images/sponsors/placeholder-silver.svg",
  },
];
