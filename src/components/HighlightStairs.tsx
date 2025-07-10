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
    <div className="highlights-stairs-carousel">
      {title && <h2 className="highlight-stairs-textBoxTitle">{title}</h2>}
      <div className="spacer-xl" />

      {isMobile ? (
        <SliderWrapper
          items={highlightsToRender}
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            768: { slidesPerView: 3.2 },
            1024: { slidesPerView: 3.3 },
          }}
          renderItem={(highlight, index) => (
            <div
              key={index}
              className="highlight-stairs-card"
              data-event-category="Awareness"
              data-event-action="Click"
              data-event-label={`Highlight - ${highlight.title}`}
            >
              <img
                src={highlight.image}
                alt={highlight.title}
                loading="lazy"
                className="highlight-stairs-image"
              />
              <div className="highlight-stairs-overlay">
                <h3 className="highlight-stairs-title">{highlight.title}</h3>
                <p className="highlight-stairs-description">{highlight.description}</p>
              </div>
            </div>
          )}
        />
      ) : (
        <div className="highlight-stairs-grid">
          {highlightsToRender.map((highlight, index) => (
            <div
              key={index}
              className="highlight-stairs-card"
              data-event-category="Awareness"
              data-event-action="Click"
              data-event-label={`Highlight - ${highlight.title}`}
            >
              <img
                loading="lazy"
                src={highlight.image}
                alt={highlight.title}
                className="highlight-stairs-image"
              />
              <div className="highlight-stairs-overlay">
                <h3 className="highlight-stairs-title">{highlight.title}</h3>
                <p className="highlight-stairs-description">{highlight.description}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}