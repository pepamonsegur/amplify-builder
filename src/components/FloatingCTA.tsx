// components/FloatingCTA.tsx
import './FloatingCTA.css';
import { Button } from '@/design-system'; // Update this path if needed

type FloatingCTAProps = {
  ctaLabel?: string;
  ctaLabelSecondary?: string;
  ctaLink?: string;
  ctaLinkSecondary?: string;
  showSecondaryButton?: boolean;
};

export default function FloatingCTA({
  ctaLabel = "Tickets",
  ctaLabelSecondary = "Watch",
  ctaLink = "#tickets",
  ctaLinkSecondary = "#tickets",
  showSecondaryButton = true
}: FloatingCTAProps) {
  return (
    <div className="floating-cta-container">
      {showSecondaryButton && (
        <Button
          variant="secondary"
          href={ctaLinkSecondary}
          className="floating-cta"
          data-event-category="Conversion"
          data-event-action="Click"
          data-event-label={`Floating ${ctaLabelSecondary} Button Footer`}
        >
          {ctaLabelSecondary}
        </Button>
      )}
      <Button
        variant="primary"
        href={ctaLink}
        className="floating-cta"
        data-event-category="Conversion"
        data-event-action="Click"
        data-event-label={`Floating ${ctaLabel} Button Footer`}
      >
        {ctaLabel}
      </Button>
    </div>
  );
}