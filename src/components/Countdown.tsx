import { useEffect, useState } from 'react';
import './Countdown.css';

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function getTimeLeft(targetDate: Date): TimeLeft {
  const now = new Date();
  const difference = targetDate.getTime() - now.getTime();

  return {
    days: Math.max(0, Math.floor(difference / (1000 * 60 * 60 * 24))),
    hours: Math.max(0, Math.floor((difference / (1000 * 60 * 60)) % 24)),
    minutes: Math.max(0, Math.floor((difference / 1000 / 60) % 60)),
    seconds: Math.max(0, Math.floor((difference / 1000) % 60)),
  };
}

export default function Countdown({ target }: { target: Date }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() => getTimeLeft(target));

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(getTimeLeft(target));
    }, 1000);
    return () => clearInterval(interval);
  }, [target]);

  const format = (value: number) => String(value).padStart(2, '0');

  return (
    <>
      <div className="spacer-xl"></div>

      <div className="countdown">
        <div className="countdown-item">
          <span className="countdown-number">{format(timeLeft.days)}</span>
          <span className="countdown-label">days</span>
        </div>
        <div className="countdown-item">
          <span className="countdown-number">{format(timeLeft.hours)}</span>
          <span className="countdown-label">hours</span>
        </div>
        <div className="countdown-item">
          <span className="countdown-number">{format(timeLeft.minutes)}</span>
          <span className="countdown-label">min</span>
        </div>
        <div className="countdown-item">
          <span className="countdown-number">{format(timeLeft.seconds)}</span>
          <span className="countdown-label">sec</span>
        </div>
      </div>
    </>
  );
}
