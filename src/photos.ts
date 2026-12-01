// Pre-wedding photos (originals in public/1, web versions in public/photos).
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

export const HERO_PHOTO = photo('6580', { focus: '50% 25%' });
export const GROOM_PHOTO = photo('6589', { focus: '50% 20%' });
export const BRIDE_PHOTO = photo('6586', { focus: '50% 22%' });

export const GALLERY: Photo[] = [
  photo('6594', { landscape: true }),
  photo('6585'),
  photo('6592'),
  photo('6587'),
  photo('6590', { landscape: true }),
  photo('6598'),
  photo('6588'),
  photo('6591'),
  photo('6596', { landscape: true }),
  photo('6597'),
  photo('6595'),
  photo('6593'),
];
