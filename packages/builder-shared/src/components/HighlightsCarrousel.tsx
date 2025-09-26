import { useRef, useEffect } from 'react';
import { Swiper as SwiperType } from 'swiper';
import SliderWrapper from './SliderWrapper';
import './HighlightsCarrousel.css';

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
  const swiperRef = useRef<SwiperType | null>(null);

  const highlightsToRender =
    Array.isArray(highlights) && highlights.length > 0 ? highlights : defaultHighlights;

  useEffect(() => {
    if (swiperRef.current) {
      swiperRef.current.update(); // 🧼 Ajuste post-mount
    }
  }, [highlightsToRender]);

  return (
    <section 
      className="highlights-carousel"
      role="region"
      aria-label="Festival highlights carousel"
    >
      {title && (
        <h2 
          className="HighlightsCarrousel-textBoxTitle"
          id="highlights-carousel-title"
        >
          {title}
        </h2>
      )}
      <div className="spacer-xl" />
      <SliderWrapper
        items={highlightsToRender}
        slidesPerView={1}
        swiperRef={swiperRef}
        breakpoints={{
          0: { slidesPerView: 1 },        // mobile muy pequeño (< 400px)
          400: { slidesPerView: 1.1 },    // mobile pequeño (400-480px)
          480: { slidesPerView: 1.2 },    // mobile grande (480-640px)
          768: { slidesPerView: 2 },      // tablet (768-1024px)
          1024: { slidesPerView: 3 },     // desktop (> 1024px)
        }}
        renderItem={(highlight, index) => (
          <div
            key={index}
            className="highlight-card"
            role="article"
            aria-labelledby={`highlight-carousel-title-${index}`}
            data-event-category="Awareness"
            data-event-action="Click"
            data-event-label={`Highlight - ${highlight.title}`}
          >
            <img
              loading="lazy"
              src={highlight.image}
              alt={`${highlight.title} - ${highlight.description}`}
              className="highlight-image"
            />
            <div 
              className="highlight-overlay"
              aria-describedby={`highlight-carousel-title-${index}`}
            >
              <h3 
                className="highlight-title"
                id={`highlight-carousel-title-${index}`}
              >
                {highlight.title}
              </h3>
              <p 
                className="highlight-description"
                aria-describedby={`highlight-carousel-title-${index}`}
              >
                {highlight.description}
              </p>
            </div>
          </div>
        )}
      />
    </section>
  );
}