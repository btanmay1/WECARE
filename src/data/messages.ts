export type PatronMessage = {
  id: number;
  name: string;
  title: string;
  affiliation: string;
  image?: string;
  /**
   * 150–250 word signed welcome letter. Follows the "Message from…" pattern
   * used in Thapar conference proceedings (e.g. THEC 2025): a warm welcome,
   * why the conference theme matters, one line encouraging participants,
   * and a closing wish — signed with name/title/affiliation below.
   */
  message: string;
};

/**
 * Patron / leadership welcome messages shown on the About page.
 * Mirrors the "Message from the Chief Guest / Vice-Chancellor / Patron"
 * front-matter section used in Thapar conference proceedings and sites
 * (e.g. THEC 2025). Names/titles are pulled from the existing Patrons
 * entries in `committee.ts` — only the letter body is a placeholder,
 * pending the actual signed message from each person.
 */
export const patronMessages: PatronMessage[] = [
  {
    id: 1,
    name: "Prof. Padmakumar Nair",
    title: "Director, TIET",
    affiliation:
      "Thapar Institute of Engineering & Technology, Deemed-to-be-University, Patiala",
    image: "/images/committee/padmakumar-nair.jpg",
    message:
      "TODO: Add the Director's welcome message for WECARE 2027 (150–250 words). Suggested shape, following the THEC 2025 pattern: (1) a warm welcome to delegates, (2) why water, environment, circular economy, adaptation, restoration & ecology matter to TIET and to the wider research community right now, (3) an encouraging note to authors/researchers presenting work, (4) a closing wish for a successful conference — signed with name, title, and affiliation.",
  },
  {
    id: 2,
    name: "Prof. Ajay Batish",
    title: "Deputy Director, TIET",
    affiliation:
      "Thapar Institute of Engineering & Technology, Deemed-to-be-University, Patiala",
    image: "/images/committee/ajay-batish.jpg",
    message:
      "TODO: Add the Deputy Director's / Co-Patron's welcome message for WECARE 2027 (150–250 words). Same shape as above: welcome, relevance of the conference theme, encouragement to participants, closing wish — signed with name, title, and affiliation.",
  },
];
