import styles from './Hero.module.css';
import { Button } from '../design-system';

type HeroProps = {
  image?: string;
  videoSrc?: string;
  title?: string;
  price?: string;
  deadline?: string;
  ctaLabel?: string;
};

export function Hero({ image, videoSrc, title, price, deadline, ctaLabel }: HeroProps) {
  return (
    <section className={styles.hero}>

      <div className={styles.media}>
        {videoSrc ? (
          <video
            className={styles.video}
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <img
            className={styles.backgroundMedia}
            src={backgroundImage}
            alt=""
            aria-hidden="true"
          />
        )}
      </div>

      <div className={styles.floatingPill}>Early Access</div>

      <div className={styles.content}>

        <div className={styles.logoBox}>
          <img src="https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/theme/images/site/2024/header/trnsmt-header-logo.png" alt="Festival Logo" />
        </div>

        <div className={styles.textBox}>
          <h1>Live the Experience</h1>
          <p>Join us for the most unforgettable weekend.</p>
          <Button variant="primary">{ctaLabel}</Button>
        </div>

      </div>
    </section>
  );
}
