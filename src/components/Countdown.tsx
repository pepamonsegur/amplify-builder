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

  const mergedLabels = { ...defaultLabels, ...labels };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    getTimeLeft(targetDate)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const newTimeLeft = getTimeLeft(targetDate);
      console.log('[⏳ Countdown]', newTimeLeft); // ← Live log every second
      setTimeLeft(newTimeLeft);
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);
  const format = (value: number) => String(value).padStart(2, '0');

  console.log("[⏱ Countdown target]:", target); 
  console.log("[⏱ Countdown targetDate]:", targetDate); 

  return (
    <div className="countdown-container">
      {logoMobile && (
        <div className="countdown-mobile-logo-wrapper">
          <img
            src={logoMobile}
            alt="Festival mobile logo"
            className="mobile-logo"
          />
        </div>
      )}

      <div className="spacer-xxl" />
      {title && <h3 className="countdown-title">{title}</h3>}
      <div className="spacer-xl" />

      <div className="countdown">
        {(['days', 'hours', 'minutes', 'seconds'] as const).map((key) => (
          <div className="countdown-item" key={key}>
            <span className="countdown-number">{format(timeLeft[key])}</span>
            <span className="countdown-label">{mergedLabels[key]}</span>
          </div>
        ))}
      </div>
    </div>
  );
}