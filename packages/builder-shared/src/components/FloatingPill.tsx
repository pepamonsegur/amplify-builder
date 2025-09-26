import { Icon } from '../design-system/Icons';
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
    <div 
      className={`floatingPill ${position === 'static' ? 'static' : ''} ${className}`}
      role="complementary"
      aria-label="Festival information"
    >
      <div className="floatingPillContainer">
        {favicon && (
          <div className="favicon-container">
            <img 
              loading="lazy" 
              src={favicon} 
              alt="Festival icon" 
              className="favicon"
              aria-hidden="true"
            />
          </div>
        )}
        
        {festivalDates && (
          <div 
            className="floatingPillItem"
            role="group"
            aria-label="Event dates"
          >
            <Icon name="Calendar" className="icon icon-body" aria-hidden="true" />
            <div aria-label={`Event dates: ${festivalDates}`}>
              {festivalDates}
            </div>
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
            aria-label={`View location: ${festivalLocation}`}
            aria-describedby="location-description"
          >
            <Icon name="MapPin" className="icon icon-body" aria-hidden="true" />
            <div className="font-bold" aria-label={`Location: ${festivalLocation}`}>
              {festivalLocation}
            </div>
            {/* Hidden description for screen readers */}
            <div id="location-description" className="sr-only">
              Click to view the festival location on the map
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
