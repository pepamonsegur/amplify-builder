import { useEffect } from 'react';
import { Button } from '../design-system';
import { Icon } from '../design-system/Icons';
import './OneTicket.css';
import type { Ticket } from '../types';

type TicketCarouselProps = {
  title: string;
  price: string;
  cta: string;
  tooltip?: string;
  payment?: string;
  description?: string;
  descriptionExtra?: string; 
  tickets?: Ticket[];
};

export function OneTicket({ title, tickets }: TicketCarouselProps) {
  const defaultTitle = 'Start with a Sunday Pass';
  const defaultTickets: Ticket[] = [
    {
      id: 1,
      name: 'VIP Sunday',
      title: 'Sunday: VIP Ticket',
      price: '€120',
      cta: 'Get Tickets',
      tooltip: 'Includes VIP access',
      payment: 'PayPal & Klarna available',
      description: 'Full VIP access all day long',
      descriptionExtra: 'Payment plans available with PayPal & Klarna',
    },
  ];

  const finalTickets = tickets ?? defaultTickets;
  const finalTitle = title ?? defaultTitle;
  const ticket = finalTickets[0];

  useEffect(() => {
    const handleScroll = () => {
      const event = new CustomEvent('autoplayStop');
      window.dispatchEvent(event);
    };
    window.addEventListener('scroll', handleScroll, { once: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!ticket) return null;

  return (

    <div className="oneticket-container">
    <h2 className="oneticket-textBoxTitle">{finalTitle}</h2>

    <div className="spacer-xl"></div>

    <div className="oneticket">
        <div className="oneticket-content">
            <p className="oneticket-soldout">
                <span className="oneticket-old-title">{ticket.title}</span>
                <span className="oneticket-old-price">{ticket.price}</span> sold out
            </p>

            <p className="oneticket-selling">
                <span className="oneticket-title">{ticket.title}</span>
                <span className="oneticket-price">{ticket.price}</span>
            </p>

            <p className="oneticket-description">{ticket.description}</p>

            <p className="oneticket-longtext">{ticket.descriptionExtra}</p>

            <p className="oneticket-note">{ticket.payment}</p>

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
    </div>

    </div>
  );
}