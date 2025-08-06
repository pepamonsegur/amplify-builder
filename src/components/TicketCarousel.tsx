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


export default function TicketCarousel({ title, subtitle, tickets, buttonVariant = "secondary", showInfoButton = false }: TicketCarouselProps & { buttonVariant?: 'primary' | 'secondary'; showInfoButton?: boolean }) {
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
      <div className="ticket-carousel">
        <h2 className="TicketCarrousel-textBoxTitle">{finalTitle}</h2>
        {subtitle && (
          <p className="TicketCarrousel-textBoxSubtitle">{subtitle}</p>
        )}
        <div className="spacer-xl"></div>

        <SliderWrapper
          items={finalTickets}
          renderItem={(ticket, i) => (
            <div key={i} className="ticket-card">
              <div className="spacer-sm"></div>
              <div className="ticket-card-inner">
                <div className="ticket-card-header">
                  <div className="ticket-card-icon">
                    <Icon name="Ticket" size={20} strokeWidth={3} className="ticket-icon" />
                  </div>
                  <h3 className="ticket-card-title">{ticket.title}</h3>
                  <p className="ticket-card-price">{ticket.price}</p>
                </div>
                <p className="ticket-card-description">{ticket.description}</p>
                <p className="ticket-card-subtext">{ticket.payment}</p>
                <div className="ticket-card-footer">
                  {showInfoButton && (
                    <div className="ticket-tooltip">
                      <Icon name="Info" size={16} className="ticket-tooltip-icon" />
                      <div className="ticket-tooltip-bubble">{ticket.tooltip}</div>
                    </div>
                  )}
                  <Button
                    variant={buttonVariant}
                    data-event-category="Purchase"
                    data-event-action="Click"
                    data-event-label={`Buy Ticket: ${ticket.title}`}
                  >
                    {ticket.cta}
                  </Button>
                </div>
                
              </div>
              <div className="spacer-sm"></div>
            </div>
          )}
          slidesPerView={1}
          breakpoints={{
            0: { slidesPerView: 1 },        // mobile muy pequeño (< 400px)
            400: { slidesPerView: 1.1 },    // mobile pequeño (400-480px)
            480: { slidesPerView: 1.5 },    // mobile grande (480-640px)
            640: { slidesPerView: 2 },      // tablet vertical (640-768px)
            768: { slidesPerView: 3 },      // tablet horizontal (768-1024px)
            1024: { slidesPerView: 3 },     // desktop chico (1024-1280px)
          }}
        />
      </div>
  );
}
