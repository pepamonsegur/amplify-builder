import { Icon } from '@/design-system/Icons';
import './FloatingPill.css';

type FloatingPillProps = {
  festivalDates?: string;
  festivalLocation?: string;
  favicon?: string;
  onLocationClick?: () => void;
  className?: string;
  position?: 'fixed' | 'static';
};

export function FloatingPill({
  festivalDates,
  festivalLocation,
  favicon,
  onLocationClick,
  className = '',
  position = 'fixed'
}: FloatingPillProps) {
  const handleScrollToMap = () => {
    if (onLocationClick) {
      onLocationClick();
    } else {
      const target = document.querySelector('#map');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className={`floatingPill ${position === 'static' ? 'static' : ''} ${className}`}>
      <div className="floatingPillContainer">
        {favicon && (
          <div className="favicon-container">
            <img loading="lazy" src={favicon} alt="Favicon" className="favicon" />
          </div>
        )}
        {festivalDates && (
          <div className="floatingPillItem">
            <Icon name="Calendar" className="icon icon-body" />
            <div>{festivalDates}</div>
          </div>
        )}

        {festivalLocation && (
          <div
            className="floatingPillItem"
            role="button"
            tabIndex={0}
            onClick={handleScrollToMap}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleScrollToMap();
              }
            }}
            style={{ cursor: 'pointer' }}
            data-event-category="Navigation"
            data-event-action="Click"
            data-event-label="FloatingPill: Location"
          >
            <Icon name="MapPin" className="icon icon-body" />
            <div className="font-bold">{festivalLocation}</div>
          </div>
        )}
      </div>
    </div>
  );
} 