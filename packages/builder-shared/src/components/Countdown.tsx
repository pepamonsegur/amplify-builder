import React, { useState, useEffect } from 'react';

interface CountdownProps {
  targetDate?: string;
  title?: string;
  showDays?: boolean;
  showHours?: boolean;
  showMinutes?: boolean;
  showSeconds?: boolean;
}

export const Countdown: React.FC<CountdownProps> = ({
  targetDate = '2024-12-31T23:59:59',
  title = 'Time until event',
  showDays = true,
  showHours = true,
  showMinutes = true,
  showSeconds = true
}) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const target = new Date(targetDate).getTime();
      const difference = target - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  return (
    <div className="countdown">
      <h3>{title}</h3>
      <div className="countdown-display">
        {showDays && (
          <div className="countdown-item">
            <span className="number">{timeLeft.days}</span>
            <span className="label">Days</span>
          </div>
        )}
        {showHours && (
          <div className="countdown-item">
            <span className="number">{timeLeft.hours}</span>
            <span className="label">Hours</span>
          </div>
        )}
        {showMinutes && (
          <div className="countdown-item">
            <span className="number">{timeLeft.minutes}</span>
            <span className="label">Minutes</span>
          </div>
        )}
        {showSeconds && (
          <div className="countdown-item">
            <span className="number">{timeLeft.seconds}</span>
            <span className="label">Seconds</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default Countdown;