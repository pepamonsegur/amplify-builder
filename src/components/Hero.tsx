import './Hero.css';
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
            <div>
              11 - 13 Aug
            </div>
          </div>
          <div className="floatingPillItem">
            <Icon name="MapPin" className="icon icon-body" />
            <div className="font-bold">
              GLASGOW GREEN
            </div>
          </div>
        </div>
      </div>

      <div className="content padding-section-medium padding-global">
        <div className="logoBox">
          <img src="https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/theme/images/site/2024/header/trnsmt-header-logo.png" alt="Festival Logo" />
        </div>

        <div className="textBox">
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
