// Pre-wedding photos (originals and web versions in public/photos).
// `src` is ~1600px for full-screen viewing, `thumb` is 480px tall for strips.

export interface Photo {
  id: string;
  src: string;
  thumb: string;
  landscape?: boolean;
  /** CSS object-position so faces stay in frame when cropped */
  focus?: string;
}

const photo = (id: string, extra: Partial<Photo> = {}): Photo => ({
  id,
  src: `/photos/${id}.webp`,
  thumb: `/photos/${id}-sm.webp`,
  ...extra,
});

// To add a photo: put the original in public/photos, make `<id>.webp` (≤1600px)
// and `<id>-sm.webp` (480px tall) next to it, then list the id here.
export const GALLERY: Photo[] = [
  photo('forest-1'), // Romantic Forest Wedding with Elephant
  photo('forest-2'), // Forest Elephant Wedding Portrait (2)
  photo('forest-3'), // Dreamy Forest Wedding Portrait (1)
];
