import { useState, useEffect, useMemo } from 'react';
import './Countdown.css';


type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

type CountdownProps = {
  target?: string; // ISO date
  labels?: {
    days?: string;
    hours?: string;
    minutes?: string;
    seconds?: string;
  };
};

const defaultTarget = new Date('2025-07-13T00:00:00');
const defaultLabels = {
  days: 'days',
  hours: 'hours',
  minutes: 'min',
  seconds: 'sec'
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

export default function Countdown({ target, labels }: CountdownProps) {
  const targetDate = useMemo(() => target ? new Date(target) : defaultTarget, [target]);
  const mergedLabels = { ...defaultLabels, ...labels };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft(targetDate));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(targetDate));
    }, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  const format = (value: number) => String(value).padStart(2, '0');

  return (
    <>
      <div className="spacer-xl"></div>

      <div className="countdown">
        <div className="countdown-item">
          <span className="countdown-number">{format(timeLeft.days)}</span>
          <span className="countdown-label">{mergedLabels.days}</span>
        </div>
        <div className="countdown-item">
          <span className="countdown-number">{format(timeLeft.hours)}</span>
          <span className="countdown-label">{mergedLabels.hours}</span>
        </div>
        <div className="countdown-item">
          <span className="countdown-number">{format(timeLeft.minutes)}</span>
          <span className="countdown-label">{mergedLabels.minutes}</span>
        </div>
        <div className="countdown-item">
          <span className="countdown-number">{format(timeLeft.seconds)}</span>
          <span className="countdown-label">{mergedLabels.seconds}</span>
        </div>
      </div>
    </>
  );
}
