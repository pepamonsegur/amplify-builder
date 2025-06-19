import './Hero.css';
import { Button } from '../design-system';
import { Icon } from '../design-system/Icons';

type HeroProps = {
  image?: string;
  videoSrc?: string;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
};

// Default values
const defaultHero = {
  image: 'https://wallpapers.com/images/hd/tomorrowland-world-s-best-music-festival-zsflruvqvikakp39.jpg',
  title: 'Experience the Best Weekend of Your Summer',
  subtitle: 'Join us for the most unforgettable weekend.',
  ctaLabel: 'Buy Tickets Now',
};

export function Hero({
  image = defaultHero.image,
  videoSrc,
  title = defaultHero.title,
  subtitle = defaultHero.subtitle,
  ctaLabel = defaultHero.ctaLabel,
}: HeroProps) {
  return (
    <section className="hero">
      <div className="heroGradient"></div>

      <div className="media">
        {videoSrc ? (
          <video
            className="video"
            src={videoSrc}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <div
            className="media"
            style={{
              backgroundImage: `
                linear-gradient(to bottom, rgba(0, 0, 0, 0) 30%, #000),
                url(${image})
              `,
            }}
          />
        )}
      </div>

      <div className="floatingPill">
        <div className="floatingPillContainer">
          <div className="floatingPillItem">
            <Icon name="Calendar" className="icon icon-body" />
            <div>11 - 13 Aug</div>
          </div>
          <div className="floatingPillItem">
            <Icon name="MapPin" className="icon icon-body" />
            <div className="font-bold">GLASGOW GREEN</div>
          </div>
        </div>
      </div>

      <div className="content padding-section-medium padding-global">
        <div className="logoBox">
          <img
            src="https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/theme/images/site/2024/header/trnsmt-header-logo.png"
            alt="Festival Logo"
          />
        </div>

        <div className="textBox">
          <h1 className="h1 uppercase">{title}</h1>
          <div className="spacer-md"></div>
          <p className="text">{subtitle}</p>
          <div className="spacer-md"></div>
          <Button variant="primary">{ctaLabel}</Button>
        </div>
      </div>
    </section>
  );
}
