import { useEffect, useState } from 'react';
import './HighlightStairs.css';
import SliderWrapper from './SliderWrapper';

type Highlight = {
  title: string;
  description: string;
  image: string;
};

type HighlightsCarouselProps = {
  title?: string;
  highlights?: Highlight[];
};

// Default fallback highlights
const defaultHighlights: Highlight[] = [
  {
    title: 'Unlimited Rides',
    description:
      'Enjoy unlimited rides between Burriana train station, nearby towns, and the festival with the Sounder Bus.',
    image:
      'https://www.queensu.ca/gazette/sites/gazettewww/files/assets/CONVO%20-%20music%20festival%20Glastonbury%20james-genchi-APJ6MvCZefM-unsplash.jpg',
  },
  {
    title: 'Sunset Stage',
    description: 'Watch your favorite acts while the sun sets over the ocean.',
    image:
      'https://www.queensu.ca/gazette/sites/gazettewww/files/assets/CONVO%20-%20music%20festival%20Glastonbury%20james-genchi-APJ6MvCZefM-unsplash.jpg',
  },
  {
    title: 'Food Court',
    description:
      'Taste flavors from all over the world with our curated food vendors.',
    image: 'https://images.unsplash.com/photo-1542831371-d531d36971e6',
  },
];

export default function HighlightsCarousel({
  title = 'Lineup Highlights',
  highlights,
}: HighlightsCarouselProps) {
  const [isMobile, setIsMobile] = useState(false);

  const mergedHighlights =
    Array.isArray(highlights) && highlights.length > 0
      ? highlights
      : defaultHighlights;

  const highlightsToRender = mergedHighlights.slice(0, 3); // ✅ limit to 3 always

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <section 
      className="highlights-stairs-carousel"
      role="region"
      aria-label="Festival highlights"
    >
      {title && (
        <h2 
          className="highlight-stairs-textBoxTitle"
          id="highlights-stairs-title"
        >
          {title}
        </h2>
      )}
      <div className="spacer-xl" />

      {isMobile ? (
        <SliderWrapper
          items={highlightsToRender}
          slidesPerView={1}
          breakpoints={{
            0: { slidesPerView: 1 },        // mobile muy pequeño (< 400px)
            400: { slidesPerView: 1.1 },    // mobile pequeño (400-480px)
            480: { slidesPerView: 1.5 },    // mobile grande (480-640px)
            640: { slidesPerView: 2 },      // tablet vertical (640-768px)
            768: { slidesPerView: 3 },      // tablet horizontal (768-1024px)
            1024: { slidesPerView: 3 },     // desktop chico (1024-1280px)
          }}
          renderItem={(highlight, index) => (
            <div
              key={index}
              className="highlight-stairs-card"
              role="article"
              aria-labelledby={`highlight-title-${index}`}
              data-event-category="Awareness"
              data-event-action="Click"
              data-event-label={`Highlight - ${highlight.title}`}
            >
              <img
                src={highlight.image}
                alt={`${highlight.title} - ${highlight.description}`}
                loading="lazy"
                className="highlight-stairs-image"
              />
              <div 
                className="highlight-stairs-overlay"
                aria-describedby={`highlight-title-${index}`}
              >
                <h3 
                  className="highlight-stairs-title"
                  id={`highlight-title-${index}`}
                >
                  {highlight.title}
                </h3>
                <p 
                  className="highlight-stairs-description"
                  aria-describedby={`highlight-title-${index}`}
                >
                  {highlight.description}
                </p>
              </div>
            </div>
          )}
        />
      ) : (
        <div 
          className="highlight-stairs-grid"
          role="group"
          aria-labelledby="highlights-stairs-title"
        >
          {highlightsToRender.map((highlight, index) => (
            <div
              key={index}
              className="highlight-stairs-card"
              role="article"
              aria-labelledby={`highlight-title-${index}`}
              data-event-category="Awareness"
              data-event-action="Click"
              data-event-label={`Highlight - ${highlight.title}`}
            >
              <img
                loading="lazy"
                src={highlight.image}
                alt={`${highlight.title} - ${highlight.description}`}
                className="highlight-stairs-image"
              />
              <div 
                className="highlight-stairs-overlay"
                aria-describedby={`highlight-title-${index}`}
              >
                <h3 
                  className="highlight-stairs-title"
                  id={`highlight-title-${index}`}
                >
                  {highlight.title}
                </h3>
                <p 
                  className="highlight-stairs-description"
                  aria-describedby={`highlight-title-${index}`}
                >
                  {highlight.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}