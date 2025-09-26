// TicketModal.tsx
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import './VivenuModal.css';
import { X } from 'lucide-react';

type TicketModalProps = {
  url: string;
  onClose: () => void;
};

export function TicketModal({ url, onClose }: TicketModalProps) {

  useEffect(() => {
    const originalOverflow = document.body.style.overflow;
    const originalPosition = document.body.style.position;
    const originalWidth = document.body.style.width;
  
    document.body.style.overflow = 'hidden';
    document.body.style.position = 'fixed';
    document.body.style.width = '100%'; // <--- Add this
  
    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.position = originalPosition;
      document.body.style.width = originalWidth;
    };
  }, []);

  return createPortal(
    <div className="ticket-modal-backdrop" onClick={onClose}>
      <div className="ticket-modal" onClick={(e) => e.stopPropagation()}>
        <div className="ticket-modal-header">
          <h2 className="ticket-modal-title">Buy Ticket</h2>
        <button className="ticket-modal-close-btn" onClick={onClose}>
          <X size={24} strokeWidth={2.5} />
        </button>
        </div>
        <iframe
          src={`${url}?embedded=true`}
          style={{
            width: '100%',
            height: '100%',
            border: 'none',
            borderRadius: '1rem',
          }}
          loading="lazy"
          allow="payment *"
          title="Vivenu Ticket"
        />
      </div>
    </div>,
    document.body
  );
}