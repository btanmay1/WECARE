/**
 * Framer Motion Animation Variants for WECARE 2027
 * Very subtle animations conforming to the conference aesthetic rules.
 */
export const MOTION_VARIANTS = {
  // Fade in animation
  fadeIn: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.5 },
    },
  },
  
  // Slide up animation on scroll (max 16px translation)
  slideUp: {
    hidden: { opacity: 0, y: 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  },

  // Stagger container for children cards/items
  staggerContainer: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  },

  // Subtle hover effect for cards
  hoverCard: {
    hover: {
      y: -4,
      scale: 1.01,
      boxShadow: "0 12px 20px -8px rgba(4, 52, 44, 0.12)",
      transition: { duration: 0.2, ease: "easeOut" as const },
    },
  },
};

export const THEME_COLORS = {
  primary: "#085041",     // Deep Teal (wecare-800)
  secondary: "#5DCAA5",   // Teal/Aqua (wecare-200)
  accent: "#1D9E75",      // Green/Teal (wecare-400)
  sand: "#5DCAA5",        // Wecare-200
  background: "#FFFFFF",
  backgroundAlt: "#F1EFE8", // surface-muted
  textHeading: "#04342C", // ink
  textBody: "#5F5E5A",    // text-secondary
};
