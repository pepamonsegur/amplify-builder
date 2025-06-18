import styles from './Hero.module.css';
import { Button } from '../design-system';
import { Icon } from '../design-system/Icons';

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

      <div className={styles.heroGradient}></div>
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

      <div className={styles.floatingPill}>
        <div className={styles.floatingPillContainer}>
          <div className={styles.floatingPillItem}>
            <Icon name="Calendar" className="icon icon-body" />
            <div>
              11 - 13 Aug
            </div>
          </div>
          <div className={styles.floatingPillItem}>
            <Icon name="MapPin" className="icon icon-body" />
            <div className="font-bold">
              GLASGOW GREEN
            </div>
          </div>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.logoBox}>
          <img src="https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/theme/images/site/2024/header/trnsmt-header-logo.png" alt="Festival Logo" />
        </div>

        <div className={styles.textBox}>
          <h1 className="h1 uppercase">Make Your Sunday Memorable</h1>
          <div className="spacer-md"></div>
          <p className="text">Join us for the most unforgettable weekend.</p>
          <div className="spacer-md"></div>
          <Button variant="primary">{ctaLabel}</Button>
        </div>

      </div>
    </section>
  );
}
