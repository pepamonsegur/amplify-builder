// components/FloatingCTA.tsx
import './FloatingCTA.css';
import { Button } from '../design-system'; // Update this path if needed

export default function FloatingCTA() {
  return (
    <div className="floating-cta-container">
      <Button
        variant="primary"
        href="#tickets"
        className="floating-cta"
        data-event-category="Conversion"
        data-event-action="Click"
        data-event-label="Floating Tickets Button"
      >
        Tickets
      </Button>
    </div>
  );
}