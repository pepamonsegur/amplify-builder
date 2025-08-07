// components/FloatingCTA.tsx
import { useState, useEffect } from 'react';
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
  const [isVisible, setIsVisible] = useState(false);
  const [isScrollingDown, setIsScrollingDown] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const updateVisibility = () => {
      const currentScrollY = window.scrollY;
      const isScrollingDownNow = currentScrollY > lastScrollY;
      
      // Show floating CTA when user scrolls down more than 100px
      if (currentScrollY > 100) {
        setIsVisible(true);
        setIsScrollingDown(isScrollingDownNow);
      } else {
        setIsVisible(false);
        setIsScrollingDown(false);
      }
      
      lastScrollY = currentScrollY;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateVisibility);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);



  return (
    <div className={`floating-cta-container ${isVisible ? 'floating-cta-visible' : 'floating-cta-hidden'} ${isScrollingDown ? 'floating-cta-scrolling-down' : ''}`}>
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