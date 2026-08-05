import type { GalleryImage } from "@/types/gallery";

/**
 * Campus & venue gallery for WECARE 2027.
 * Event photographs will be added here once the conference takes place;
 * for now this showcases the TIET, Patiala campus and venue buildings.
 */
export const galleryData: GalleryImage[] = [
  {
    id: 1,
    src: "/images/hero/tiet_admin-alt.jpg",
    alt: "TIET Administrative Clock Tower Building, front view",
    caption: "The iconic Administrative Clock Tower at TIET, Patiala",
    category: "Campus",
  },
  {
    id: 2,
    src: "/images/hero/thapar_image.jpg",
    alt: "Modern academic block courtyard at TIET",
    caption: "Contemporary academic block and central courtyard",
    category: "Campus",
  },
  {
    id: 3,
    src: "/images/hero/tiet_admin.jpg",
    alt: "TIET main entrance building with fountain",
    caption: "Main entrance and landscaped fountain, TIET campus",
    category: "Campus",
  },
];
