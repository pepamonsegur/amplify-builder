import { useEffect, useState } from 'react';
import ReactDOM from 'react-dom';
import './AccommodationModal.css';
import type { Accommodation } from '@/types';
import { Button } from '@/design-system/Button';
import { Icon } from '@/design-system/Icons';

type Props = {
  accommodation: Accommodation;
  isOpen: boolean;
  onClose: () => void;
  onShopClick?: () => void;
};

export function AccommodationModal({ accommodation, isOpen, onClose, onShopClick }: Props) {
  const [layoutRoot, setLayoutRoot] = useState<HTMLElement | null>(null);

  useEffect(() => {
    const el = document.getElementById('app-layout');
    setLayoutRoot(el);
  }, []);

  if (!isOpen || !layoutRoot) return null;

  return ReactDOM.createPortal(
    <div className="accommodation-modal-backdrop" onClick={onClose}>
      <div className="accommodation-modal" onClick={(e) => e.stopPropagation()}>
        <div className="accommodation-modal-close-btn-container"> 

            <div className="accommodation-modal-subhead">
            {accommodation.subhead && <p>{accommodation.subhead}</p>}
            </div>

          <button className="accommodation-modal-close-btn" onClick={onClose} aria-label="Close modal">
            <Icon name="X" size={24} strokeWidth={2.5} color="var(--color-content-60)" />
          </button>
        </div>
        <div className="accommodation-modal-container">
          <div className="accommodation-modal-media">
            <img loading="lazy" src={accommodation.image} alt={accommodation.title} className="accommodation-modal-image" />
          </div>
          <div className="accommodation-modal-content">
            <div className="accommodation-modal-title-container">
            <h3 className="accommodation-modal-title">{accommodation.title}</h3>
            <p className="accommodation-modal-distance">{accommodation.distance}</p>
            <p className="accommodation-modal-price">{accommodation.price}</p>
            </div>
            <p className="accommodation-modal-description">{accommodation.description}</p>
            <div className="spacer-md"></div>
            {accommodation.url?.trim() && (
              <Button
                onClick={onShopClick}
                href={accommodation.url}
                className="accommodation-book-btn"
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