import { useEffect } from 'react';
import { Button } from '../design-system';
import { Icon } from '../design-system/Icons';
import SliderWrapper from './SliderWrapper'; // Asegurate de que esté bien importado
import './TicketCarrousel.css';
import type { Ticket } from '../types';


type TicketCarouselProps = {
  title?: string;
  tickets?: Ticket[];
};

export default function TicketCarousel({ title, tickets }: TicketCarouselProps) {
  const defaultTitle = 'Start with a Sunday Pass';
  const defaultTickets: Ticket[] = [
    {
      title: 'Sunday: VIP Ticket',
      price: '£165.00 + fees',
      cta: 'Get Tickets',
      tooltip: 'Includes access to VIP area, bars & chill zone',
      payment: 'Payment plans available with PayPal & Klarna',
      description:
        'Join us on Sunday, 13th July! Enjoy access to the VIP area, bars and street food, chill out zone and seated areas, enhanced toilet facilities and extended hours to midnight.',
    },
    {
      title: 'Sunday: VIP+ Ticket',
      price: '£260.00 + fees',
      cta: 'Get Tickets',
      tooltip: 'Front of stage access and VIP+ bar',
      payment: 'Payment plans available with PayPal & Klarna',
      description:
        'Everything in VIP plus a VIP+ Bar in the front pen and access near the main stage.',
    },
    // ...más si querés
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

  const renderTicketCard = (ticket: Ticket, i: number) => (
    <div className="ticket-card" key={i}>
      <div className="ticket-card-inner">
      <div className="spacer-sm"></div>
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
          <div className="ticket-tooltip">
            <Icon name="Info" size={16} className="ticket-tooltip-icon" />
            <div className="ticket-tooltip-bubble">{ticket.tooltip}</div>
          </div>

          <Button
            variant="primary"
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
  );

  return (
      <div className="ticket-carousel">
        <h2 className="TicketCarrousel-textBoxTitle">{finalTitle}</h2>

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
                  <div className="ticket-tooltip">
                    <Icon name="Info" size={16} className="ticket-tooltip-icon" />
                    <div className="ticket-tooltip-bubble">{ticket.tooltip}</div>
                  </div>
                  <Button
                    variant="primary"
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
          slidesPerView={1.2}
          loop={false}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            768: { slidesPerView: 3.2 },
            1024: { slidesPerView: 3.3 },
          }}
        />
      </div>
  );
}
