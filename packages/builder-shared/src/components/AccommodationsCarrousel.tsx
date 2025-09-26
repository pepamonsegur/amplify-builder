import { useEffect, useState } from 'react';
import SliderWrapper from './SliderWrapper';
import './AccommodationsCarrousel.css';
import type { Accommodation } from '../types';
import { AccommodationModal } from './AccommodationModal'; // create this component

type AccommodationCarouselProps = {
  title?: string;
  accommodations?: Accommodation[];
  accommodation?: Accommodation;
};

export default function AccommodationCarousel({ title, accommodations }: AccommodationCarouselProps) {
  const [selectedAccommodation, setSelectedAccommodation] = useState<Accommodation | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenModal = (acc: Accommodation) => {
    setSelectedAccommodation(acc);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedAccommodation(null);
  };

  const defaultTitle = 'Accommodations';
  const defaultAccommodations: Accommodation[] = [
    {
      title: 'Hotel Example',
      image: 'https://unsplash.com/photos/white-bed-linen-with-throw-pillows-Yrxr3bsPdS0',
      distance: '12 min from event',
      price: '€ 200 night',
    },
    {
      title: 'Beach Apartments',
      image: 'https://unsplash.com/photos/white-bed-linen-with-throw-pillows-Yrxr3bsPdS0',
      distance: '8 min from event',
      price: '€ 175 night',
    },
    {
      title: 'Boutique Stay',
      image: 'https://unsplash.com/photos/white-bed-linen-with-throw-pillows-Yrxr3bsPdS0',
      distance: '10 min from event',
      price: '€ 220 night',
    },
  ];

  const finalItems = Array.isArray(accommodations) ? accommodations : defaultAccommodations;
  const finalTitle = title ?? defaultTitle;

  useEffect(() => {
    const handleScroll = () => {
      const event = new CustomEvent('autoplayStop');
      window.dispatchEvent(event);
    };
    window.addEventListener('scroll', handleScroll, { once: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      className="accommodation-carousel"
      role="region"
      aria-label="Accommodation options"
    >
      <h2 
        className="AccommodationCarousel-title"
        id="accommodation-carousel-title"
      >
        {finalTitle}
      </h2>
      <div className="spacer-xl" />

      <SliderWrapper
        items={finalItems}
        renderItem={(item, i) => (
          <div 
            key={i} 
            className="accommodation-card"
            role="article"
            aria-labelledby={`accommodation-title-${i}`}
          >
            <a 
              href="#" 
              onClick={(e) => { e.preventDefault(); handleOpenModal(item); }}
              aria-label={`View details for ${item.title} - ${item.distance} - ${item.price}`}
              aria-describedby={`accommodation-title-${i}`}
            >
              <div className="accommodation-image-container">
                <img 
                  loading="lazy" 
                  src={item.image} 
                  alt={`${item.title} accommodation`} 
                  className="accommodation-image" 
                />
              </div>
              <h3 
                className="accommodation-title"
                id={`accommodation-title-${i}`}
              >
                {item.title}
              </h3>
              <p 
                className="accommodation-distance"
                aria-label={`Distance: ${item.distance}`}
              >
                {item.distance}
              </p>
              <div className="spacer-sm" />
              <p 
                className="accommodation-price"
                aria-label={`Price: ${item.price}`}
              >
                <strong>{item.price}</strong>
              </p>
            </a>
          </div>
        )}
        breakpoints={{
          0: { slidesPerView: 1 },        // mobile muy pequeño (< 400px)
          400: { slidesPerView: 1.1 },    // mobile pequeño (400-480px)
          480: { slidesPerView: 1.5 },    // mobile grande (480-640px)
          640: { slidesPerView: 2 },      // tablet vertical (640-768px)
          768: { slidesPerView: 2 },      // tablet horizontal (768-1024px)
          1024: { slidesPerView: 3 },     // desktop chico (1024-1280px)
          1280: { slidesPerView: 4 },     // desktop grande (> 1280px)
        }}
      />

      {selectedAccommodation && (
        <AccommodationModal
          accommodation={selectedAccommodation}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
        />
      )}
    </section>
  );
}
