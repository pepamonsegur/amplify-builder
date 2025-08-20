import React from 'react';

declare global {
  interface HTMLMuxPlayerElement extends HTMLElement {
    media?: HTMLMediaElement;
    muted: boolean;
    volume?: number;
    currentTime?: number;
    duration?: number;
    play?: () => Promise<void>;
    pause?: () => void;
  }

  interface HTMLElementTagNameMap {
    'mux-player': HTMLMuxPlayerElement;
  }

  namespace JSX {
    interface IntrinsicElements {
      'mux-player': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        'stream-type'?: string;
        'playback-id'?: string;
        'metadata-video-title'?: string;
        'metadata-viewer-user-id'?: string;
        'controls'?: boolean;
        'autoplay'?: boolean;
        'muted'?: boolean;
        'playsinline'?: boolean;
        'download'?: boolean;
      };
    }
  }
} 