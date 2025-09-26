import React from 'react';

interface HeroProps {
  title?: string;
  subtitle?: string;
  backgroundImage?: string;
  ctaText?: string;
  ctaLink?: string;
}

export const Hero: React.FC<HeroProps> = ({
  title = 'Welcome to our Festival!',
  subtitle = 'Join us for an amazing experience',
  backgroundImage,
  ctaText = 'Get Tickets',
  ctaLink = '#tickets'
}) => {
  const heroStyle = backgroundImage ? {
    backgroundImage: `url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center'
  } : {};

  return (
    <section className="hero" style={heroStyle}>
      <div className="hero-content">
        <h1>{title}</h1>
        <p>{subtitle}</p>
        <a href={ctaLink} className="cta-button">
          {ctaText}
        </a>
      </div>
    </section>
  );
};

export default Hero;