/** The four windows a screen is drawn for. A style sheet names them, `@media --phone, --flat { … }`, and never writes its own limits; vite.config.ts puts the conditions in their place.
 *  Where one window needs a second limit, it is added to the name: `@media --desk and (max-width: 1100px)`. */
export const FORMATS = {
  /** A computer, a television, a Steam Deck, a tablet lying down. */ desk: '(min-aspect-ratio: 1/1) and (min-height: 481px)',
  /** A tablet held upright. */ tablet: '(max-aspect-ratio: 1/1) and (min-width: 701px)',
  /** A phone held upright. */ phone: '(max-aspect-ratio: 1/1) and (max-width: 700px)',
  /** A phone lying down. */ flat: '(min-aspect-ratio: 1/1) and (max-height: 480px)',
} as const;
export const spelled = (media: string): string => media.replace(/--(\w+)/g, (all, name: string) => FORMATS[name as keyof typeof FORMATS] ?? all);
