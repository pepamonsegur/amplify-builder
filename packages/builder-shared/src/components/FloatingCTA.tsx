// components/FloatingCTA.tsx
import { useState, useEffect } from 'react';
import './FloatingCTA.css';
import { Button } from '@/design-system'; // Update this path if needed
import { LineupModal } from './LineupModal';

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
  const [isLineupModalOpen, setIsLineupModalOpen] = useState(false);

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

  const handlePrimaryClick = (e: React.MouseEvent) => {
    // Check if we're in Boomtown by looking for the data-festival attribute
    const appLayout = document.querySelector('#app-layout') as HTMLElement;
    const isBoomtown = appLayout?.getAttribute('data-festival') === 'boomtown';
    
    if (isBoomtown) {
      // We're in Boomtown, prevent default and focus on the share button to open the bottom sheet
      e.preventDefault();
      const shareVideoButton = document.querySelector('#cta-share-dropdown') as HTMLButtonElement;
      if (shareVideoButton) {
        shareVideoButton.focus();
      }
    }
  };

  const handleSecondaryClick = (e: React.MouseEvent) => {
    // Check if we're in Hospitality Weekender
    const appLayout = document.querySelector('#app-layout') as HTMLElement;
    const isHospitalityWeekender = appLayout?.getAttribute('data-festival') === 'hospitalityweekender';
    
    if (isHospitalityWeekender) {
      e.preventDefault();
      setIsLineupModalOpen(true);
    }
  };



  return (
    <>
      <div className={`floating-cta-container ${isVisible ? 'floating-cta-visible' : 'floating-cta-hidden'} ${isScrollingDown ? 'floating-cta-scrolling-down' : ''}`}>
        {showSecondaryButton && (
          <Button
            variant="secondary"
            href={ctaLinkSecondary}
            className="floating-cta"
            data-event-category="Conversion"
            data-event-action="Click"
            data-event-label={`Floating ${ctaLabelSecondary} Button Footer`}
            onClick={handleSecondaryClick}
          >
            {ctaLabelSecondary}
          </Button>
        )}
        <Button
          variant="primary"
          href={ctaLink}
          onClick={handlePrimaryClick}
          className="floating-cta"
          data-event-category="Conversion"
          data-event-action="Click"
          data-event-label={`Floating ${ctaLabel} Button Footer`}
        >
          {ctaLabel}
        </Button>
      </div>
      
      <LineupModal 
        isOpen={isLineupModalOpen} 
        onClose={() => setIsLineupModalOpen(false)}
        festival="hospitalityweekender"
      />
    </>
  );
}