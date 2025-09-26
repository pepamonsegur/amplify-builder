import { Builder } from '@builder.io/react';

// Import all shared components
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { Countdown } from './components/Countdown';
import { Accordion } from './components/Accordion';
import { Map } from './components/Map';
import { Social } from './components/Social';
import { FloatingCTA } from './components/FloatingCTA';
import { FloatingPill } from './components/FloatingPill';
import { InfoBlock } from './components/InfoBlock';
import { Legal } from './components/Legal';
import { OneTicket } from './components/OneTicket';
import { ShareVideo } from './components/ShareVideo';
import { SliderWrapper } from './components/SliderWrapper';
import { HighlightStairs } from './components/HighlightStairs';
import { HighlightsCarrousel } from './components/HighlightsCarrousel';
import { AccommodationsCarrousel } from './components/AccommodationsCarrousel';
import { TransportCarrousel } from './components/TransportCarrousel';
import { TicketCarrousel } from './components/TicketCarrousel';
import { ArtistCarrousel } from './components/ArtistCarrousel';
import { TikTokCarrousel } from './components/TikTokCarrousel';
import { AccommodationModal } from './components/AccommodationModal';
import { LineupModal } from './components/LineupModal';
import { VivenuModal } from './components/VivenuModal';
import { CookieConsent } from './components/CookieConsent';

// Import CSS
import './styles/global.css';

/**
 * Register all shared Builder.io components
 * Call this function after builder.init() in your project
 */
export function registerSharedComponents() {
  // Hero Components
  Builder.registerComponent(Hero, {
    name: 'Hero',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Welcome to the Festival'
      },
      {
        name: 'subtitle',
        type: 'string',
        defaultValue: 'Experience the magic'
      },
      {
        name: 'backgroundImage',
        type: 'file',
        allowedFileTypes: ['jpeg', 'jpg', 'png', 'svg', 'webp']
      },
      {
        name: 'ctaText',
        type: 'string',
        defaultValue: 'Get Tickets'
      },
      {
        name: 'ctaLink',
        type: 'string',
        defaultValue: '#tickets'
      }
    ]
  });

  // Footer Component
  Builder.registerComponent(Footer, {
    name: 'Footer',
    inputs: [
      {
        name: 'logo',
        type: 'file',
        allowedFileTypes: ['jpeg', 'jpg', 'png', 'svg']
      },
      {
        name: 'socialLinks',
        type: 'list',
        subFields: [
          {
            name: 'platform',
            type: 'string',
            enum: ['facebook', 'instagram', 'twitter', 'youtube', 'tiktok']
          },
          {
            name: 'url',
            type: 'string'
          }
        ]
      },
      {
        name: 'copyright',
        type: 'string',
        defaultValue: '© 2024 Festival. All rights reserved.'
      }
    ]
  });

  // Countdown Component
  Builder.registerComponent(Countdown, {
    name: 'Countdown',
    inputs: [
      {
        name: 'targetDate',
        type: 'string',
        defaultValue: '2024-12-31T00:00:00Z'
      },
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Time Until Festival'
      },
      {
        name: 'showDays',
        type: 'boolean',
        defaultValue: true
      },
      {
        name: 'showHours',
        type: 'boolean',
        defaultValue: true
      },
      {
        name: 'showMinutes',
        type: 'boolean',
        defaultValue: true
      },
      {
        name: 'showSeconds',
        type: 'boolean',
        defaultValue: true
      }
    ]
  });

  // Accordion Component
  Builder.registerComponent(Accordion, {
    name: 'Accordion',
    inputs: [
      {
        name: 'items',
        type: 'list',
        subFields: [
          {
            name: 'title',
            type: 'string'
          },
          {
            name: 'content',
            type: 'richText'
          }
        ]
      },
      {
        name: 'allowMultiple',
        type: 'boolean',
        defaultValue: false
      }
    ]
  });

  // Map Component
  Builder.registerComponent(Map, {
    name: 'Map',
    inputs: [
      {
        name: 'latitude',
        type: 'number',
        defaultValue: 40.7128
      },
      {
        name: 'longitude',
        type: 'number',
        defaultValue: -74.0060
      },
      {
        name: 'zoom',
        type: 'number',
        defaultValue: 13
      },
      {
        name: 'markerTitle',
        type: 'string',
        defaultValue: 'Festival Location'
      }
    ]
  });

  // Social Component
  Builder.registerComponent(Social, {
    name: 'Social',
    inputs: [
      {
        name: 'platform',
        type: 'string',
        enum: ['facebook', 'instagram', 'twitter', 'youtube', 'tiktok']
      },
      {
        name: 'url',
        type: 'string'
      },
      {
        name: 'showShareButton',
        type: 'boolean',
        defaultValue: true
      }
    ]
  });

  // Floating CTA Component
  Builder.registerComponent(FloatingCTA, {
    name: 'FloatingCTA',
    inputs: [
      {
        name: 'text',
        type: 'string',
        defaultValue: 'Get Tickets Now'
      },
      {
        name: 'link',
        type: 'string',
        defaultValue: '#tickets'
      },
      {
        name: 'position',
        type: 'string',
        enum: ['bottom-right', 'bottom-left', 'top-right', 'top-left'],
        defaultValue: 'bottom-right'
      }
    ]
  });

  // Floating Pill Component
  Builder.registerComponent(FloatingPill, {
    name: 'FloatingPill',
    inputs: [
      {
        name: 'text',
        type: 'string',
        defaultValue: 'Limited Time Offer'
      },
      {
        name: 'backgroundColor',
        type: 'color',
        defaultValue: '#ff6b6b'
      },
      {
        name: 'textColor',
        type: 'color',
        defaultValue: '#ffffff'
      }
    ]
  });

  // Info Block Component
  Builder.registerComponent(InfoBlock, {
    name: 'InfoBlock',
    inputs: [
      {
        name: 'title',
        type: 'string'
      },
      {
        name: 'content',
        type: 'richText'
      },
      {
        name: 'icon',
        type: 'file',
        allowedFileTypes: ['jpeg', 'jpg', 'png', 'svg']
      }
    ]
  });

  // Legal Component
  Builder.registerComponent(Legal, {
    name: 'Legal',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Terms & Conditions'
      },
      {
        name: 'content',
        type: 'richText'
      }
    ]
  });

  // One Ticket Component
  Builder.registerComponent(OneTicket, {
    name: 'OneTicket',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'General Admission'
      },
      {
        name: 'price',
        type: 'string',
        defaultValue: '$99'
      },
      {
        name: 'description',
        type: 'string'
      },
      {
        name: 'features',
        type: 'list',
        subFields: [
          {
            name: 'feature',
            type: 'string'
          }
        ]
      },
      {
        name: 'ctaText',
        type: 'string',
        defaultValue: 'Buy Now'
      },
      {
        name: 'ctaLink',
        type: 'string'
      }
    ]
  });

  // Share Video Component
  Builder.registerComponent(ShareVideo, {
    name: 'ShareVideo',
    inputs: [
      {
        name: 'videoUrl',
        type: 'string'
      },
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Watch Our Video'
      },
      {
        name: 'autoplay',
        type: 'boolean',
        defaultValue: false
      }
    ]
  });

  // Slider Wrapper Component
  Builder.registerComponent(SliderWrapper, {
    name: 'SliderWrapper',
    inputs: [
      {
        name: 'items',
        type: 'list',
        subFields: [
          {
            name: 'title',
            type: 'string'
          },
          {
            name: 'image',
            type: 'file',
            allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp']
          },
          {
            name: 'description',
            type: 'string'
          }
        ]
      },
      {
        name: 'autoplay',
        type: 'boolean',
        defaultValue: true
      },
      {
        name: 'autoplayDelay',
        type: 'number',
        defaultValue: 3000
      }
    ]
  });

  // Highlight Stairs Component
  Builder.registerComponent(HighlightStairs, {
    name: 'HighlightStairs',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Event Highlights'
      },
      {
        name: 'items',
        type: 'list',
        subFields: [
          {
            name: 'title',
            type: 'string'
          },
          {
            name: 'description',
            type: 'string'
          },
          {
            name: 'icon',
            type: 'file',
            allowedFileTypes: ['jpeg', 'jpg', 'png', 'svg']
          }
        ]
      }
    ]
  });

  // Highlights Carrousel Component
  Builder.registerComponent(HighlightsCarrousel, {
    name: 'HighlightsCarrousel',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Festival Highlights'
      },
      {
        name: 'items',
        type: 'list',
        subFields: [
          {
            name: 'title',
            type: 'string'
          },
          {
            name: 'image',
            type: 'file',
            allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp']
          },
          {
            name: 'description',
            type: 'string'
          }
        ]
      }
    ]
  });

  // Accommodations Carrousel Component
  Builder.registerComponent(AccommodationsCarrousel, {
    name: 'AccommodationsCarrousel',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Accommodations'
      },
      {
        name: 'accommodations',
        type: 'list',
        subFields: [
          {
            name: 'name',
            type: 'string'
          },
          {
            name: 'image',
            type: 'file',
            allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp']
          },
          {
            name: 'description',
            type: 'string'
          },
          {
            name: 'price',
            type: 'string'
          },
          {
            name: 'bookingLink',
            type: 'string'
          }
        ]
      }
    ]
  });

  // Transport Carrousel Component
  Builder.registerComponent(TransportCarrousel, {
    name: 'TransportCarrousel',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Transportation Options'
      },
      {
        name: 'transportOptions',
        type: 'list',
        subFields: [
          {
            name: 'name',
            type: 'string'
          },
          {
            name: 'icon',
            type: 'file',
            allowedFileTypes: ['jpeg', 'jpg', 'png', 'svg']
          },
          {
            name: 'description',
            type: 'string'
          },
          {
            name: 'price',
            type: 'string'
          }
        ]
      }
    ]
  });

  // Ticket Carrousel Component
  Builder.registerComponent(TicketCarrousel, {
    name: 'TicketCarrousel',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Tickets'
      },
      {
        name: 'tickets',
        type: 'list',
        subFields: [
          {
            name: 'name',
            type: 'string'
          },
          {
            name: 'price',
            type: 'string'
          },
          {
            name: 'description',
            type: 'string'
          },
          {
            name: 'features',
            type: 'list',
            subFields: [
              {
                name: 'feature',
                type: 'string'
              }
            ]
          },
          {
            name: 'ctaText',
            type: 'string',
            defaultValue: 'Buy Now'
          },
          {
            name: 'ctaLink',
            type: 'string'
          }
        ]
      }
    ]
  });

  // Artist Carrousel Component
  Builder.registerComponent(ArtistCarrousel, {
    name: 'ArtistCarrousel',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Lineup'
      },
      {
        name: 'artists',
        type: 'list',
        subFields: [
          {
            name: 'name',
            type: 'string'
          },
          {
            name: 'image',
            type: 'file',
            allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp']
          },
          {
            name: 'genre',
            type: 'string'
          },
          {
            name: 'stage',
            type: 'string'
          },
          {
            name: 'time',
            type: 'string'
          }
        ]
      }
    ]
  });

  // TikTok Carrousel Component
  Builder.registerComponent(TikTokCarrousel, {
    name: 'TikTokCarrousel',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Social Media'
      },
      {
        name: 'videos',
        type: 'list',
        subFields: [
          {
            name: 'videoUrl',
            type: 'string'
          },
          {
            name: 'caption',
            type: 'string'
          }
        ]
      }
    ]
  });

  // Accommodation Modal Component
  Builder.registerComponent(AccommodationModal, {
    name: 'AccommodationModal',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Book Accommodation'
      },
      {
        name: 'accommodations',
        type: 'list',
        subFields: [
          {
            name: 'name',
            type: 'string'
          },
          {
            name: 'image',
            type: 'file',
            allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp']
          },
          {
            name: 'description',
            type: 'string'
          },
          {
            name: 'price',
            type: 'string'
          },
          {
            name: 'bookingLink',
            type: 'string'
          }
        ]
      }
    ]
  });

  // Lineup Modal Component
  Builder.registerComponent(LineupModal, {
    name: 'LineupModal',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Full Lineup'
      },
      {
        name: 'artists',
        type: 'list',
        subFields: [
          {
            name: 'name',
            type: 'string'
          },
          {
            name: 'image',
            type: 'file',
            allowedFileTypes: ['jpeg', 'jpg', 'png', 'webp']
          },
          {
            name: 'genre',
            type: 'string'
          },
          {
            name: 'stage',
            type: 'string'
          },
          {
            name: 'time',
            type: 'string'
          }
        ]
      }
    ]
  });

  // Vivenu Modal Component
  Builder.registerComponent(VivenuModal, {
    name: 'VivenuModal',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Buy Tickets'
      },
      {
        name: 'url',
        type: 'string'
      },
      {
        name: 'buttonText',
        type: 'string',
        defaultValue: 'Get Tickets'
      }
    ]
  });

  // Cookie Consent Component
  Builder.registerComponent(CookieConsent, {
    name: 'CookieConsent',
    inputs: [
      {
        name: 'title',
        type: 'string',
        defaultValue: 'Cookie Policy'
      },
      {
        name: 'message',
        type: 'string',
        defaultValue: 'We use cookies to enhance your experience.'
      },
      {
        name: 'acceptText',
        type: 'string',
        defaultValue: 'Accept'
      },
      {
        name: 'declineText',
        type: 'string',
        defaultValue: 'Decline'
      }
    ]
  });
}

// Export individual components for direct use
export {
  Hero,
  Footer,
  Countdown,
  Accordion,
  Map,
  Social,
  FloatingCTA,
  FloatingPill,
  InfoBlock,
  Legal,
  OneTicket,
  ShareVideo,
  SliderWrapper,
  HighlightStairs,
  HighlightsCarrousel,
  AccommodationsCarrousel,
  TransportCarrousel,
  TicketCarrousel,
  ArtistCarrousel,
  TikTokCarrousel,
  AccommodationModal,
  LineupModal,
  VivenuModal,
  CookieConsent
};
