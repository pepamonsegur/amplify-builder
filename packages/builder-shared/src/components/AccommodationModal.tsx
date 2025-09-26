import { useEffect, useState, useRef } from 'react';
import ReactDOM from 'react-dom';
import './AccommodationModal.css';
import type { Accommodation } from '../types';
import { Button } from '../design-system/Button';
import { Icon } from '../design-system/Icons';

type Props = {
  accommodation: Accommodation;
  isOpen: boolean;
  onClose: () => void;
  onShopClick?: () => void;
};

export function AccommodationModal({ accommodation, isOpen, onClose, onShopClick }: Props) {
  const [layoutRoot, setLayoutRoot] = useState<HTMLElement | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = document.getElementById('app-layout');
    setLayoutRoot(el);
  }, []);

  useEffect(() => {
    if (isOpen) {
      // Store the currently focused element
      previousFocusRef.current = document.activeElement as HTMLElement;
      
      // Focus the modal
      if (modalRef.current) {
        modalRef.current.focus();
      }
      
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
      
      // Handle escape key
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          onClose();
        }
      };
      
      document.addEventListener('keydown', handleEscape);
      return () => {
        document.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = '';
        
        // Restore focus when modal closes
        if (previousFocusRef.current) {
          previousFocusRef.current.focus();
        }
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen || !layoutRoot) return null;

  return ReactDOM.createPortal(
    <div 
      className="accommodation-modal-backdrop" 
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="accommodation-modal-title"
      aria-describedby="accommodation-modal-description"
      aria-hidden={!isOpen}
    >
      <div 
        className="accommodation-modal" 
        onClick={(e) => e.stopPropagation()}
        ref={modalRef}
        tabIndex={-1}
        role="document"
        aria-label="Accommodation details"
      >
        <div className="accommodation-modal-close-btn-container"> 
          <div className="accommodation-modal-subhead">
            {accommodation.subhead && (
              <p 
                className="accommodation-modal-subhead-text"
                aria-describedby="accommodation-modal-title"
              >
                {accommodation.subhead}
              </p>
            )}
          </div>

          <button 
            className="accommodation-modal-close-btn" 
            onClick={onClose} 
            aria-label="Close accommodation details"
            aria-describedby="accommodation-modal-title"
          >
            <Icon name="X" size={24} strokeWidth={2.5} color="var(--color-content-60)" aria-hidden="true" />
            <span className="sr-only">Close</span>
          </button>
        </div>
        <div className="accommodation-modal-container">
          <div className="accommodation-modal-media">
            <img 
              loading="lazy" 
              src={accommodation.image} 
              alt={`${accommodation.title} accommodation`} 
              className="accommodation-modal-image" 
            />
          </div>
          <div className="accommodation-modal-content">
            <div className="accommodation-modal-title-container">
              <h3 
                className="accommodation-modal-title"
                id="accommodation-modal-title"
              >
                {accommodation.title}
              </h3>
              <p 
                className="accommodation-modal-distance"
                aria-label={`Distance: ${accommodation.distance}`}
              >
                {accommodation.distance}
              </p>
              <p 
                className="accommodation-modal-price"
                aria-label={`Price: ${accommodation.price}`}
              >
                {accommodation.price}
              </p>
            </div>
            <p 
              className="accommodation-modal-description"
              id="accommodation-modal-description"
              aria-describedby="accommodation-modal-title"
            >
              {accommodation.description}
            </p>
            <div className="spacer-md"></div>
            {accommodation.url?.trim() && (
              <Button
                onClick={onShopClick}
                href={accommodation.url}
                className="accommodation-book-btn"
                aria-label={`Book ${accommodation.title} - opens in new tab`}
              >
                Go to shop
              </Button>
            )}
          </div>
        </div>
      
        <div className="spacer-md"></div>
      </div>
    </div>,
    layoutRoot
  );
}
