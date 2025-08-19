import React, { useEffect } from 'react';
import { Icon } from '@/design-system/Icons';
import './LineupModal.css';

interface LineupModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LineupModal: React.FC<LineupModalProps> = ({ isOpen, onClose }) => {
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
            src="/hospitalityweekender/images/line_up.jpg" 
            alt="Hospitality Weekender 2026 Lineup"
            className="lineup-image"
          />
        </div>
      </div>
    </div>
  );
};
