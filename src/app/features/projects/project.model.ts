export interface LivePreview {
  readonly type: 'live';
  /** Accessible name of the embedded page. The page itself is the project's `liveUrl`. */
  readonly title: string;
}

export interface ImagePreview {
  readonly type: 'image';
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
  readonly caption: string;
  readonly linkLabel: string;
  readonly fit?: 'contain' | 'cover';
  readonly position?: string;
  readonly background?: string;
}

interface ProjectDetails {
  readonly title: string;
  readonly category: string;
  readonly badge: string;
  readonly description: string;
  readonly highlights: readonly string[];
  readonly tech: readonly string[];
  readonly sourceUrl: string;
  /** Text in the address bar of the browser frame. */
  readonly addressBar: string;
}

/** A live preview embeds the running site, so such a project always has a `liveUrl`. */
export type Project = ProjectDetails &
  (
    | { readonly preview: LivePreview; readonly liveUrl: string }
    | { readonly preview: ImagePreview; readonly liveUrl?: string }
  );
