import { useEffect } from 'react';
import { Button } from '../design-system';
import { Icon } from '../design-system/Icons';
import SliderWrapper from './SliderWrapper';
import './TransportCarrousel.css';

type Transport = {
  mode: string;
  icon: string;
  price?: string;
  description: string;
  cta: string;
  url?: string;
};

type TransportData = {
  title?: string;
  transports?: Transport[];
  footer?: string;
};

export default function TransportCarousel({ title, transports, footer }: TransportData) {
  const defaultTitle = 'Plan your trip to the beach';

  const defaultTransports = [
    {
      mode: 'Bus Shuttle',
      icon: 'Bus',
      price: 'From €5',
      description: 'Frequent service between city and venue',
      cta: 'Book now',
    },
    {
      mode: 'Bike Rental',
      icon: 'Bike',
      price: 'From €10/day',
      description: 'Eco-friendly option for local transport',
      cta: 'Rent a bike',
    },
    {
      mode: 'Train',
      icon: 'Train',
      price: 'See timetable',
      description: 'Fast regional trains stop near the venue',
      cta: 'Check schedule',
    },
  ];

  const finalTitle = title ?? defaultTitle;
  const finalTransports = Array.isArray(transports) && transports.length > 0
    ? transports
    : defaultTransports;

  useEffect(() => {
    const handleScroll = () => {
      const event = new CustomEvent('autoplayStop');
      window.dispatchEvent(event);
    };
    window.addEventListener('scroll', handleScroll, { once: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="transport-carousel">
      <h2 className="TransportCarrousel-textBoxTitle">{finalTitle}</h2>
      <div className="spacer-xl" />

      <SliderWrapper
        items={finalTransports}
        slidesPerView={1}
        breakpoints={{
          0: { slidesPerView: 1 },        // mobile muy pequeño (< 400px)
          400: { slidesPerView: 1.1 },    // mobile pequeño (400-480px)
          480: { slidesPerView: 1.5 },    // mobile grande (480-640px)
          640: { slidesPerView: 2 },      // tablet vertical (640-768px)
          768: { slidesPerView: 3 },      // tablet horizontal (768-1024px)
          1024: { slidesPerView: 3 },     // desktop chico (1024-1280px)
        }}
        renderItem={(transport, i) => (
          <div key={i} className="swiper-slide-content">
            <div className="transport-card">
              <div className="transport-card-inner">
                <div className="transport-card-header">
                  <div className="transport-card-icon">
                    <Icon
                      name={transport.icon}
                      size={20}
                      strokeWidth={3}
                      className="transport-icon"
                    />
                  </div>
                  
                  <h3 className="transport-card-title">{transport.mode}</h3>
                  
                  {transport.price && (
                    <p className="transport-card-price">{transport.price}</p>
                  )}
                </div>
                <div className="spacer-xl" />
                <p className="transport-card-description">{transport.description}</p>
                <div className="spacer-md" />
                {transport.cta?.trim() && (
                    <div className="transport-card-footer">
                      {transport.url ? (
                        <a 
                          href={transport.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="transport-link"
                          data-event-category="Transport"
                          data-event-action="Click"
                          data-event-label={`Transport: ${transport.mode}`}
                        >
                          <Button variant="secondary">
                            {transport.cta}
                          </Button>
                        </a>
                      ) : (
                        <Button
                          variant="secondary"
                          data-event-category="Transport"
                          data-event-action="Click"
                          data-event-label={`Transport: ${transport.mode}`}
                        >
                          {transport.cta}
                        </Button>
                      )}
                    </div>
                  )}
              </div>
            </div>
          </div>
        )}
      />

      {footer && (
        <>
          <div className="spacer-md" />
          <p className="transport-card-footer-note">{footer}</p>
        </>
      )}
    </div>
  );
}
