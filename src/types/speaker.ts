/**
 * Represents a speaker (keynote or invited).
 */
export interface Speaker {
  id: number;
  slug: string;
  name: string;
  designation: string;
  affiliation: string;
  bio: string;
  talkTitle?: string;
  talkAbstract?: string;
  image?: string;
  type: "keynote" | "invited";
}
