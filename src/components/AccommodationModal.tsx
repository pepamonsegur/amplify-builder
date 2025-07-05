import ReactDOM from 'react-dom';
import './AccommodationModal.css';
import type { Accommodation } from '../types';
import { Button } from '../design-system/Button';

type Props = {
  accommodation: Accommodation;
  isOpen: boolean;
  onClose: () => void;
  onShopClick?: () => void;
};

const layoutRoot = document.getElementById('app-layout');

export function AccommodationModal({ accommodation, isOpen, onClose, onShopClick }: Props) {
  if (!isOpen) return null;

  return layoutRoot
    ? ReactDOM.createPortal(
        <div className="accommodation-modal-backdrop" onClick={onClose}>
          <div className="accommodation-modal" onClick={(e) => e.stopPropagation()}>
            <button className="accommodation-modal-close-btn" onClick={onClose}>×</button>

            <div className="accommodation-modal-container">
              <div className="accommodation-modal-media">
                <img src={accommodation.image} alt={accommodation.title} className="accommodation-modal-image" />
              </div>

              <div className="accommodation-modal-content">
                <h2>{accommodation.title}</h2>
                <p>{accommodation.price}</p>
                <p>{accommodation.distance}</p>
                <p>{accommodation.description}</p>
                <Button onClick={onShopClick} className="accommodation-book-btn">
                  Go to shop
                </Button>
              </div>
            </div>
          </div>
        </div>,
        layoutRoot
      )
    : null;
}

