/**
 * Represents a committee member.
 */
export interface CommitteeMember {
  id: number;
  name: string;
  designation: string;
  affiliation: string;
  role?: string; // e.g. Patron, Convener, Coordinator, etc.
  image?: string;
  email?: string;
  /**
   * Optional 2–3 sentence academic/professional bio, following the
   * pattern used by AIDL-HCSY's committee profiles: current title/dept,
   * research area, and one notable prior affiliation or achievement.
   * Leave undefined (not empty string) for members whose bio hasn't
   * been confirmed yet — the card simply omits the bio block.
   */
  bio?: string;
}

/**
 * Represents a grouped list of committee members.
 */
export interface CommitteeGroup {
  category: "organizing" | "advisory" | "technical" | "patrons";
  title: string;
  members: CommitteeMember[];
}
