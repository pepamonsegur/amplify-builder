import { useEffect, useState } from 'react';
import { Button } from '@/design-system';
import { Icon } from '@/design-system/Icons';
import './OneTicket.css';
import type { Ticket } from '@/types';
import { TicketModal } from './VivenuModal';

type TicketCarouselProps = {
  title: string;
  price: string;
  cta: string;
  oldTitle?: string;
  oldPrice?: string;
  tooltip?: string;
  payment?: string;
  description?: string;
  descriptionExtra?: string; 
  tickets?: Ticket[];
};

export function OneTicket({ title, tickets }: TicketCarouselProps) {
  const defaultTitle = 'Start with a Sunday Pass';
  const [isVivenuModalOpen, setIsVivenuModalOpen] = useState(false);

  const defaultTickets: Ticket[] = [
    {
      id: 1,
      name: 'VIP Sunday',
      title: 'Sunday: VIP Ticket',
      price: '€120',
      oldTitle: 'VIP Sunday',
      oldPrice: '€120',
      cta: 'Get Tickets',
      tooltip: 'Includes VIP access',
      payment: 'PayPal & Klarna available',
      description: 'Full VIP access all day long',
      descriptionExtra: 'Payment plans available with PayPal & Klarna',
    },
  ];
  
  function extractId(url: string): string {
    try {
      const parts = url.split('/');
      return parts[parts.length - 1];
    } catch {
      return '';
    }
  }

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
          {ticket.oldTitle && ticket.oldPrice && (
          <p className="oneticket-soldout">
            <span className="oneticket-old-title">{ticket.oldTitle}</span>
            <span className="oneticket-old-price">{ticket.oldPrice}</span> sold out
          </p>
          )}

            <div className="oneticket-selling-container">
                <p className="oneticket-title">{ticket.title}</p>
                <p className="oneticket-price">{ticket.price}</p>
            </div>


            <p className="oneticket-description">{ticket.description}</p>

            <p className="oneticket-longtext">{ticket.descriptionExtra}</p>

            <p className="oneticket-note">{ticket.payment}</p>

            <div className="ticket-card-footer">
                <div className="ticket-tooltip">
                <Icon name="Info" size={16} className="ticket-tooltip-icon" />
                <div className="ticket-tooltip-bubble">{ticket.tooltip}</div>
                </div>
                {ticket.url ? (
                    ticket.url.includes('vivenu.com') ? (
                      <>
                        <Button
                          variant="primary"
                          className="oneticket_button"
                          data-event-category="Purchase"
                          data-event-action="Click"
                          data-event-label={`Open Modal: ${ticket.title}`}
                          onClick={() => setIsVivenuModalOpen(true)}
                        >
                          {ticket.cta}
                        </Button>

                        {isVivenuModalOpen && (
                          <TicketModal url={ticket.url} onClose={() => setIsVivenuModalOpen(false)} />
                        )}
                      </>
                    ) : (
                      <a
                        href={ticket.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-event-id={extractId(ticket.url)}
                        data-event-category="Purchase"
                        data-event-action="Click"
                        className="oneticket_button"
                        data-event-label={`Buy Ticket: ${ticket.title}`}
                        style={{ textDecoration: 'none' }}
                      >
                        <Button variant="primary">{ticket.cta}</Button>
                      </a>
                    )
                  ) : (
                    <Button
                      variant="primary"
                      disabled
                      className="oneticket_button"
                      aria-disabled
                    >
                      Not Available
                    </Button>
                  )}
            </div>
        </div>
    </div>

    </div>
  );
}