export interface NavItem {
  title: string;
  href: string;
  disabled?: boolean;
  external?: boolean;
  children?: NavItem[];
}

export const mainNavConfig: NavItem[] = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "About",
    href: "/about",
    children: [
      {
        title: "About Conference",
        href: "/about",
      },
      {
        title: "Host Institute (TIET)",
        href: "/about/host-institute",
      },
    ],
  },
  {
    title: "Themes",
    href: "/themes",
  },
  {
    title: "Committee",
    href: "/committee",
    children: [
      {
        title: "Overview & Patrons",
        href: "/committee",
      },
      {
        title: "Organizing Committee",
        href: "/committee/organizing",
      },
      {
        title: "Advisory Committee",
        href: "/committee/advisory",
      },
      {
        title: "Technical Committee",
        href: "/committee/technical",
      },
    ],
  },
  {
    title: "Speakers",
    href: "/speakers",
  },
  {
    title: "Call For Papers",
    href: "/call-for-papers",
    children: [
      {
        title: "Scope & Tracks",
        href: "/call-for-papers",
      },
      {
        title: "Submission Guidelines",
        href: "/call-for-papers/submission-guidelines",
      },
    ],
  },
  {
    title: "Registration",
    href: "/registration",
    children: [
      {
        title: "Fees & Payment",
        href: "/registration",
      },
      {
        title: "Instructions & Policy",
        href: "/registration/instructions",
      },
    ],
  },
  {
    title: "Dates",
    href: "/dates",
  },
  {
    title: "Venue & Travel",
    href: "/venue",
    children: [
      {
        title: "Location & Travel",
        href: "/venue",
      },
      {
        title: "Accommodation",
        href: "/venue/accommodation",
      },
    ],
  },
  {
    title: "Sponsors",
    href: "/sponsors",
  },
  {
    title: "Publication",
    href: "/publication",
  },
  {
    title: "Downloads",
    href: "/downloads",
  },
  {
    title: "Gallery",
    href: "/gallery",
  },
  {
    title: "Contact",
    href: "/contact",
  },
];

export const footerNavConfig = {
  conference: [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Themes", href: "/themes" },
    { title: "Dates", href: "/dates" },
    { title: "Contact", href: "/contact" },
  ],
  authors: [
    { title: "Call for Papers", href: "/call-for-papers" },
    { title: "Submission Guidelines", href: "/call-for-papers/submission-guidelines" },
    { title: "Registration Fees", href: "/registration" },
    { title: "Instructions", href: "/registration/instructions" },
  ],
  venue: [
    { title: "Venue & Map", href: "/venue" },
    { title: "Accommodation", href: "/venue/accommodation" },
    { title: "Gallery", href: "/gallery" },
    { title: "Downloads", href: "/downloads" },
    { title: "Sponsors", href: "/sponsors" },
    { title: "Publication", href: "/publication" },
  ],
};
