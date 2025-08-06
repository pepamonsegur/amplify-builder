import React from 'react';

declare global {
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