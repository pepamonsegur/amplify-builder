import React, { useEffect } from 'react';
import { Icon } from '../design-system/Icons';
import './LineupModal.css';

interface LineupModalProps {
  isOpen: boolean;
  onClose: () => void;
  festival?: string;
}

export const LineupModal: React.FC<LineupModalProps> = ({ isOpen, onClose, festival }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Get current festival if not provided
  const currentFestival = festival || (() => {
    const appLayout = document.querySelector('#app-layout') as HTMLElement;
    return appLayout?.getAttribute('data-festival') || 'template';
  })();

  // Generate lineup image path based on festival - use relative path for production
  const lineupImagePath = `./images/line_up.jpg`;
  
  // Debug: Log the path being used
  console.log('Lineup image path:', lineupImagePath);
  console.log('Current festival:', currentFestival);
  
  // Generate alt text based on festival
  const festivalNames: Record<string, string> = {
    'hospitalityweekender': 'Hospitality Weekender',
    'hospitality': 'Hospitality',
    'boomtown': 'Boomtown',
    'template': 'Festival'
  };
  
  const festivalName = festivalNames[currentFestival] || 'Festival';
  const altText = `${festivalName} Lineup`;

  return (
    <div className="lineup-modal-overlay" onClick={onClose}>
      <div className="lineup-modal" onClick={(e) => e.stopPropagation()}>
        <button 
          className="lineup-modal-close"
          onClick={onClose}
          aria-label="Close lineup modal"
        >
          <Icon name="X" />
        </button>
        
        <div className="lineup-modal-content">
          <img 
            src={lineupImagePath}
            alt={altText}
            className="lineup-image"
          />
        </div>
      </div>
    </div>
  );
};
