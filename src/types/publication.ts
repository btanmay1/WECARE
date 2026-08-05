/**
 * Represents publication partner and indexing details.
 */
export interface PublicationPartner {
  id: number;
  name: string;
  type: string; // e.g. "Proceedings", "Journal", "Book Series"
  indexing: string[]; // e.g. ["Scopus", "Web of Science"]
  logo?: string;
  description?: string;
}
