/**
 * Represents a sponsorship tier option.
 */
export interface SponsorshipTier {
  id: number;
  name: "Platinum" | "Golden" | "Silver" | string;
  price: string;
  benefits: string[];
}

/**
 * Represents a confirmed sponsor details.
 */
export interface Sponsor {
  id: number;
  name: string;
  tier: "Platinum" | "Golden" | "Silver" | string;
  logo: string;
  url?: string;
}
