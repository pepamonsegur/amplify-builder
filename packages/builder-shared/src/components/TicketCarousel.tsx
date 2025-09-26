import React from 'react';

interface TicketFeature {
  feature: string;
}

interface Ticket {
  name: string;
  price: string;
  description?: string;
  features?: TicketFeature[];
  ctaText?: string;
  ctaLink?: string;
}

interface TicketCarouselProps {
  tickets?: Ticket[];
}

export const TicketCarousel: React.FC<TicketCarouselProps> = ({
  tickets = []
}) => {
  if (tickets.length === 0) {
    return (
      <div className="ticket-carousel">
        <h2>Ticket Options</h2>
        <p>No tickets available at this time.</p>
      </div>
    );
  }

  return (
    <div className="ticket-carousel">
      <h2>Choose Your Ticket</h2>
      <div className="tickets-grid">
        {tickets.map((ticket, index) => (
          <div key={index} className="ticket-card">
            <h3>{ticket.name}</h3>
            <div className="price">{ticket.price}</div>
            
            {ticket.description && (
              <p className="description">{ticket.description}</p>
            )}
            
            {ticket.features && ticket.features.length > 0 && (
              <ul className="features">
                {ticket.features.map((feature, featureIndex) => (
                  <li key={featureIndex}>{feature.feature}</li>
                ))}
              </ul>
            )}
            
            {ticket.ctaLink && (
              <a href={ticket.ctaLink} className="ticket-cta">
                {ticket.ctaText || 'Buy Now'}
              </a>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default TicketCarousel;