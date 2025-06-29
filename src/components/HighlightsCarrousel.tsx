import SliderWrapper from './SliderWrapper';
import './HighlightsCarrousel.css';

type Highlight = {
  title: string;
  description: string;
  image: string;
};

type HighlightsSlider = {
  title?: string;
  subtitle?: string;
  highlights?: Highlight[];
};

type HighlightsCarouselProps = HighlightsSlider;

// Default fallback highlights
const defaultHighlights: Highlight[] = [
  {
    title: 'Unlimited Rides',
    description:
      'Enjoy unlimited rides between Burriana train station, nearby towns, and the festival with the Sounder Bus.',
    image: 'https://www.queensu.ca/gazette/sites/gazettewww/files/assets/CONVO%20-%20music%20festival%20Glastonbury%20james-genchi-APJ6MvCZefM-unsplash.jpg',
  },
  {
    title: 'Unlimited Rides',
    description:
      'Enjoy unlimited rides between Burriana train station, nearby towns, and the festival with the Sounder Bus.',
    image: 'https://www.queensu.ca/gazette/sites/gazettewww/files/assets/CONVO%20-%20music%20festival%20Glastonbury%20james-genchi-APJ6MvCZefM-unsplash.jpg',
  },
  {
    title: 'Unlimited Rides',
    description:
      'Enjoy unlimited rides between Burriana train station, nearby towns, and the festival with the Sounder Bus.',
    image: 'https://www.queensu.ca/gazette/sites/gazettewww/files/assets/CONVO%20-%20music%20festival%20Glastonbury%20james-genchi-APJ6MvCZefM-unsplash.jpg',
  },
  {
    title: 'Unlimited Rides',
    description:
      'Enjoy unlimited rides between Burriana train station, nearby towns, and the festival with the Sounder Bus.',
    image: 'https://www.queensu.ca/gazette/sites/gazettewww/files/assets/CONVO%20-%20music%20festival%20Glastonbury%20james-genchi-APJ6MvCZefM-unsplash.jpg',
  },
  {
    title: 'Unlimited Rides',
    description:
      'Enjoy unlimited rides between Burriana train station, nearby towns, and the festival with the Sounder Bus.',
    image: 'https://www.queensu.ca/gazette/sites/gazettewww/files/assets/CONVO%20-%20music%20festival%20Glastonbury%20james-genchi-APJ6MvCZefM-unsplash.jpg',
  },
];

export default function HighlightsCarousel({
  title = 'Lineup Highlights',
  highlights,
}: HighlightsCarouselProps) {
  const highlightsToRender = Array.isArray(highlights) && highlights.length > 0 ? highlights : defaultHighlights;

  return (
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
          className="highlight-card"
          data-event-category="Awareness"
          data-event-action="Click"
          data-event-label={`Highlight - ${highlight.title}`}
        >
          <img src={highlight.image} alt={highlight.title} className="highlight-image" />
          <div className="highlight-overlay">
            <h3 className="highlight-title">{highlight.title}</h3>
            <p className="highlight-description">{highlight.description}</p>
          </div>
        </div>
      )}
    />
  );
}
