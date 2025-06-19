import { useEffect } from 'react';
import { Button } from '../design-system';
import { Icon } from '../design-system/Icons';
import SliderWrapper from './SliderWrapper'; // Asegurate de que esté bien importado
import './TicketCarrousel.css';

type Ticket = {
  title: string;
  price: string;
  description: string;
  cta: string;
  tooltip: string;
  payment: string;
};

const tickets: Ticket[] = [
  {
    title: 'Sunday: VIP Ticket',
    price: '£165.00 + fees',
    cta: 'Get Tickets',
    tooltip: 'I am a tooltip',
    payment: 'Payment plans available with PayPal & Klarna',
    description:
      'Join us on Sunday, 13th July! Enjoy access to the VIP area, bars and street food, chill out zone and seated areas, enhanced toilet facilities and extended hours to midnight.',
  },
  {
    title: 'Sunday: VIP+ Ticket',
    price: '£260.00 + fees',
    cta: 'Get Tickets',
    tooltip: 'I am a tooltip',
    payment: 'Payment plans available with PayPal & Klarna',
    description:
      'Join us on Sunday, 13th July! VIP+ gives you all the benefits from VIP, a VIP+ Bar in front pen, and gets you a spot down the front of the main stage.',
  },
  {
    title: 'Sunday: VIP+ Ticket',
    price: '£260.00 + fees',
    cta: 'Get Tickets',
    tooltip: 'I am a tooltip',
    payment: 'Payment plans available with PayPal & Klarna',
    description:
      'Join us on Sunday, 13th July! VIP+ gives you all the benefits from VIP, a VIP+ Bar in front pen, and gets you a spot down the front of the main stage.',
  },
  {
    title: 'Sunday: VIP+ Ticket',
    price: '£260.00 + fees',
    cta: 'Get Tickets',
    tooltip: 'I am a tooltip',
    payment: 'Payment plans available with PayPal & Klarna',
    description:
      'Join us on Sunday, 13th July! VIP+ gives you all the benefits from VIP, a VIP+ Bar in front pen, and gets you a spot down the front of the main stage.',
  },
  {
    title: 'Sunday: VIP+ Ticket',
    price: '£260.00 + fees',
    cta: 'Get Tickets',
    tooltip: 'I am a tooltip',
    payment: 'Payment plans available with PayPal & Klarna',
    description:
      'Join us on Sunday, 13th July! VIP+ gives you all the benefits from VIP, a VIP+ Bar in front pen, and gets you a spot down the front of the main stage.',
  },
  // más tickets...
];

export default function TicketCarousel() {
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
        <Button variant="primary">{ticket.cta}</Button>
      </div>
    </div>
  );

  return (
    <div className="container padding-section-medium padding-global">
      <div className="spacer-md"></div>
      <div className="ticket-carousel">
        <h2 className="h5 text-color-action-content uppercase">Start with a Sunday Pass</h2>
        <div className="spacer-xl"></div>

        <SliderWrapper
          items={tickets}
          renderItem={renderTicketCard}
          // autoplay={true}
          slidesPerView={1.2}
          breakpoints={{
            640: { slidesPerView: 2.2 },
            768: { slidesPerView: 3.2 },
            1024: { slidesPerView: 3.3 },
          }}
        />
      </div>
    </div>
  );
}
