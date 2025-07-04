import { useEffect } from 'react';
import SliderWrapper from './SliderWrapper';
import './AccommodationsCarrousel.css';

type Accommodation = {
  title: string;
  image: string;
  distance: string; // e.g., "12 min from event"
  price: string;    // e.g., "€ 200 night"
};

type AccommodationCarouselProps = {
  title?: string;
  accommodations?: Accommodation[];
};

export default function AccommodationCarousel({ title, accommodations }: AccommodationCarouselProps) {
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

  const finalItems = accommodations ?? defaultAccommodations;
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
    <div className="accommodation-carousel">
      <h2 className="AccommodationCarousel-title">{finalTitle}</h2>
      <div className="spacer-xl" />

      <SliderWrapper
        items={finalItems}
        renderItem={(item, i) => (
          <div key={i} className="accommodation-card">
            <img src={item.image} alt={item.title} className="accommodation-image" />
            <h3 className="accommodation-title">{item.title}</h3>
            <p className="accommodation-distance">{item.distance}</p>
            <div className="spacer-sm" />
            <p className="accommodation-price"><strong>{item.price}</strong></p>
          </div>
        )}
        slidesPerView={1.2}
        breakpoints={{
          640: { slidesPerView: 2.2 },
          1024: { slidesPerView: 3.3 },
        }}
      />
    </div>
  );
}