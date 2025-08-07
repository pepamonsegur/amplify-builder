import { useState, useEffect, useMemo } from 'react';
import './Countdown.css';
import type { CountdownConfig } from '@/types';

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

const defaultTarget = new Date('2025-07-13T00:00:00');
const defaultLabels = {
  days: 'days',
  hours: 'hours',
  minutes: 'min',
  seconds: 'sec',
};

function getTimeLeft(targetDate: Date): TimeLeft {
  const now = new Date();
  const diff = targetDate.getTime() - now.getTime();

  return {
    days: Math.max(0, Math.floor(diff / (1000 * 60 * 60 * 24))),
    hours: Math.max(0, Math.floor((diff / (1000 * 60 * 60)) % 24)),
    minutes: Math.max(0, Math.floor((diff / 1000 / 60) % 60)),
    seconds: Math.max(0, Math.floor((diff / 1000) % 60)),
  };
}

export default function Countdown({
  target,
  labels,
  title,
  logoMobile,
}: CountdownConfig) {
  const targetDate = useMemo(
    () => (target ? new Date(target) : defaultTarget),
    [target]
  );

  const mergedLabels = useMemo(() => ({ ...defaultLabels, ...labels }), [labels]);

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    getTimeLeft(targetDate)
  );

  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      const newTimeLeft = getTimeLeft(targetDate);
      setTimeLeft(newTimeLeft);
      
      // Check if countdown has expired
      const totalSeconds = newTimeLeft.days * 86400 + newTimeLeft.hours * 3600 + newTimeLeft.minutes * 60 + newTimeLeft.seconds;
      setIsExpired(totalSeconds === 0);
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const format = (value: number) => String(value).padStart(2, '0');

  // Generate accessible countdown message
  const getCountdownMessage = () => {
    if (isExpired) {
      return "The event has started!";
    }
    
    const parts = [];
    if (timeLeft.days > 0) parts.push(`${timeLeft.days} ${mergedLabels.days}`);
    if (timeLeft.hours > 0) parts.push(`${timeLeft.hours} ${mergedLabels.hours}`);
    if (timeLeft.minutes > 0) parts.push(`${timeLeft.minutes} ${mergedLabels.minutes}`);
    if (timeLeft.seconds > 0) parts.push(`${timeLeft.seconds} ${mergedLabels.seconds}`);
    
    return parts.length > 0 ? `Time remaining: ${parts.join(', ')}` : "Event starting soon";
  };

  return (
    <div 
      className="countdown-container"
      role="region"
      aria-label="Event countdown timer"
      aria-describedby="countdown-description"
    >
      {/* Screen reader announcement */}
      <div 
        id="countdown-description" 
        className="sr-only"
        aria-live="polite"
        aria-atomic="true"
      >
        {getCountdownMessage()}
      </div>

      {logoMobile && (
        <div className="countdown-mobile-logo-wrapper">
          <img
            src={logoMobile}
            alt="Festival mobile logo"
            className="mobile-logo"
            aria-hidden="true"
          />
        </div>
      )}

      <div className="spacer-xxl" />
      
      {title && (
        <h3 
          className="countdown-title"
          id="countdown-title"
        >
          {title}
        </h3>
      )}
      
      <div className="spacer-xl" />

      <div 
        className="countdown"
        role="timer"
        aria-labelledby="countdown-title"
        aria-live="polite"
        aria-atomic="true"
        aria-describedby="countdown-status"
      >
        {/* Status for screen readers */}
        <div id="countdown-status" className="sr-only">
          {isExpired ? "Event has started" : "Countdown in progress"}
        </div>

        {(['days', 'hours', 'minutes', 'seconds'] as const).map((key) => (
          <div 
            className="countdown-item" 
            key={key}
            role="group"
            aria-label={`${mergedLabels[key]} remaining`}
          >
            <span 
              className="countdown-number"
              aria-label={`${timeLeft[key]} ${mergedLabels[key]}`}
            >
              {format(timeLeft[key])}
            </span>
            <span 
              className="countdown-label"
              aria-hidden="true"
            >
              {mergedLabels[key]}
            </span>
          </div>
        ))}
      </div>

      {/* Additional context for screen readers */}
      <div className="sr-only">
        {isExpired ? (
          <p>Event is now live! Join us for an amazing experience.</p>
        ) : (
          <p>Get ready for an incredible event. Don't miss out!</p>
        )}
      </div>
    </div>
  );
}