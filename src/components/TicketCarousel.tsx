import { useEffect } from 'react';
import { Button } from '@/design-system';
import { Icon } from '@/design-system/Icons';
import SliderWrapper from './SliderWrapper'; // Asegurate de que esté bien importado
import './TicketCarrousel.css';
import type { Ticket } from '@/types';


type TicketCarouselProps = {
  title?: string;
  subtitle?: string;
  tickets?: Ticket[];
};


export default function TicketCarousel({ title, subtitle, tickets, showInfoButton = false }: TicketCarouselProps & { showInfoButton?: boolean }) {
  const defaultTitle = 'Start with a Sunday Pass';
  const defaultTickets: Ticket[] = [
    {
      id: 1,
      name: 'Sunday VIP Ticket',
      title: 'Sunday: VIP Ticket',
      price: '€ 150',
      cta: 'Get Tickets',
      tooltip: 'Includes VIP area',
      payment: 'PayPal, Klarna',
      description: 'Enjoy access to the VIP area...',
      descriptionExtra: 'Payment plans available with PayPal & Klarna',
        },
    {
      id: 2,
      name: 'Sunday VIP Ticket',
      title: 'Sunday: VIP Ticket',
      price: '€ 150',
      cta: 'Get Tickets',
      tooltip: 'Includes VIP area',
      payment: 'PayPal, Klarna',
      description: 'Enjoy access to the VIP area...',
      descriptionExtra: 'Payment plans available with PayPal & Klarna',
        },
  ];

  const finalTickets = tickets ?? defaultTickets;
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
      className="ticket-carousel"
      role="region"
      aria-label="Ticket options"
    >
      <h2 
        className="TicketCarrousel-textBoxTitle"
        id="ticket-carousel-title"
      >
        {finalTitle}
      </h2>
      {subtitle && (
        <p 
          className="TicketCarrousel-textBoxSubtitle"
          aria-describedby="ticket-carousel-title"
        >
          {subtitle}
        </p>
      )}
      <div className="spacer-xl"></div>

      <SliderWrapper
        items={finalTickets}
        renderItem={(ticket, i) => (
          <div 
            key={i} 
            className="ticket-card"
            role="article"
            aria-labelledby={`ticket-title-${i}`}
          >
            <div className="spacer-sm"></div>
              <div className="ticket-card-inner">
                <div className="ticket-card-content">
                
                  <div className="ticket-card-header">
                    <div 
                      className="ticket-card-icon"
                      aria-hidden="true"
                    >
                      <Icon name="Ticket" size={20} strokeWidth={3} className="ticket-icon" />
                    </div>
                    <h3 
                      className="ticket-card-title"
                      id={`ticket-title-${i}`}
                    >
                      {ticket.title}
                    </h3>
                    <p 
                      className="ticket-card-price"
                      aria-label={`Price: ${ticket.price.replace(/<[^>]*>/g, '')}`}
                      dangerouslySetInnerHTML={{ __html: ticket.price }}
                    />
                  </div>
                  <p 
                    className="ticket-card-description"
                    aria-describedby={`ticket-title-${i}`}
                  >
                    {ticket.description}
                  </p>
                  <p 
                    className="ticket-card-subtext"
                    aria-label={`Payment methods: ${ticket.payment}`}
                  >
                    {ticket.payment}
                  </p>
              </div>
              <div className="ticket-card-footer">
                {showInfoButton && (
                  <div 
                    className="ticket-tooltip"
                    role="tooltip"
                    aria-label={`Additional information: ${ticket.tooltip}`}
                  >
                    <Icon name="Info" size={16} className="ticket-tooltip-icon" aria-hidden="true" />
                    <div className="ticket-tooltip-bubble">{ticket.tooltip}</div>
                  </div>
                )}
                <div className="ticket-buttons">
                  <Button
                    variant="primary"
                    href={ticket.url}
                    aria-label={`Purchase ${ticket.title} for ${ticket.price}`}
                    data-event-category="Purchase"
                    data-event-action="Click"
                    data-event-label={`Buy Ticket: ${ticket.title}`}
                  >
                    {ticket.cta}
                  </Button>
                  {ticket.secondaryCta && (
                    <Button
                      variant="tertiary"
                      href={ticket.secondary_url}
                      aria-label={`Secondary action for ${ticket.title}`}
                      data-event-category="Purchase"
                      data-event-action="Click"
                      data-event-label={`Secondary: ${ticket.title}`}
                    >
                      {ticket.secondaryCta}
                    </Button>
                  )}
                </div>
              </div>
              
            </div>
            <div className="spacer-sm"></div>
          </div>
        )}
        slidesPerView={1}
        breakpoints={{
          0: { slidesPerView: 1.1 },        // mobile muy pequeño (< 400px)
          400: { slidesPerView: 1.2 },    // mobile pequeño (400-480px)
          480: { slidesPerView: 1.5 },    // mobile grande (480-640px)
          640: { slidesPerView: 2 },      // tablet vertical (640-768px)
          768: { slidesPerView: 3 },      // tablet horizontal (768-1024px)
          1024: { slidesPerView: 3 },     // desktop chico (1024-1280px)
        }}
      />
    </section>
  );
}
