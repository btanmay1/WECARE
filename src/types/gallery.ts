/**
 * Represents a single image in the campus/venue gallery.
 */
export interface GalleryImage {
  id: number;
  src: string;
  alt: string;
  caption: string;
  /** Optional category tag shown as a badge on the image. */
  category?: string;
}
