import './Hero.css';
import { useEffect, useState } from 'react';
import { Button } from '@/design-system';
import { FloatingPill } from './FloatingPill';
import { LineupModal } from './LineupModal';

type HeroProps = {
  image: string;
  logo: string;
  videoSrc?: string;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaLabelSecondary?: string;
  ctaLink?: string;
  ctaLinkSecondary?: string;
  logoMobile?: string;
  festivalName?: string;
  festivalDates?: string; // ✅ agregado
  festivalLocation?: string;
  favicon?: string;
};

const defaultHero = {
  image: 'https://wallpapers.com/images/hd/tomorrowland-world-s-best-music-festival-zsflruvqvikakp39.jpg',
  title: 'Experience the Best Weekend of Your Summer',
  subtitle: 'Join us for the most unforgettable weekend.',
  ctaLabel: 'Buy Tickets Now',
  ctaLabelSecondary: 'Learn More',
  ctaLink: 'https://www.tomorrowland.com',
  ctaLinkSecondary: 'https://www.tomorrowland.com',
  logo: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/theme/images/site/2024/header/trnsmt-header-logo.png',
  logoMobile: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/theme/images/site/2024/header/trnsmt-header-logo.png',
  festivalName: 'Tomorrowland',
  festivalDates: '11 - 13 Aug', // ✅ default
  festivalLocation: 'GLASGOW GREEN',
  favicon: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/theme/images/site/2024/header/trnsmt-header-logo.png',
};

export function Hero({
  image = defaultHero.image,
  videoSrc,
  title = defaultHero.title,
  subtitle = defaultHero.subtitle,
  logo = defaultHero.logo,
  logoMobile,
  ctaLabel = defaultHero.ctaLabel,
  ctaLabelSecondary = defaultHero.ctaLabelSecondary,
  ctaLink = defaultHero.ctaLink,
  ctaLinkSecondary = defaultHero.ctaLinkSecondary,
  festivalName = defaultHero.festivalName,
  festivalDates = defaultHero.festivalDates,
  festivalLocation = defaultHero.festivalLocation,
  favicon = defaultHero.favicon,
}: HeroProps) {
  
  const [isMobile, setIsMobile] = useState(false);
  const [gradientColor, setGradientColor] = useState('#000');
  const [gradientStartColor, setGradientStartColor] = useState('');
  const [gradientStartPosition, setGradientStartPosition] = useState('');
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [isLineupModalOpen, setIsLineupModalOpen] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 767px)');
    setIsMobile(mediaQuery.matches);
    const handleResize = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mediaQuery.addEventListener('change', handleResize);
    return () => mediaQuery.removeEventListener('change', handleResize);
  }, []);

  useEffect(() => {
    // Esperar a que el DOM esté listo y el CSS cargado
    const checkForRoot = () => {
      // Buscar cualquier elemento con data-festival
      let root = document.querySelector('[data-festival]') as HTMLElement;
      
      // Si no encuentra por data-festival, intentar por clase
      if (!root) {
        root = document.querySelector('.festival-theme-template') as HTMLElement;
      }
      
      // Si no encuentra por clase, intentar por ID
      if (!root) {
        root = document.querySelector('#app-layout') as HTMLElement;
      }
      
      if (root) {
        const festivalId = root.dataset.festival?.toLowerCase();
        
        if (festivalId) {
          root.classList.add(festivalId);
        }
        
        // Esperar un poco más para que el CSS se aplique completamente
        setTimeout(() => {
          const computedStyle = getComputedStyle(root);
          const tokenColor = computedStyle.getPropertyValue('--gradient-overlay-color').trim();
          const startColor = computedStyle.getPropertyValue('--gradient-start-color').trim();
          const startPosition = computedStyle.getPropertyValue('--gradient-start-position').trim();
          
          // Solo establecer si las variables están definidas en CSS
          if (tokenColor && tokenColor !== '' && tokenColor !== 'initial') setGradientColor(tokenColor);
          if (startColor && startColor !== '' && startColor !== 'initial') setGradientStartColor(startColor);
          if (startPosition && startPosition !== '' && startPosition !== 'initial') setGradientStartPosition(startPosition);
        }, 100);
      } else {
        // Si no encuentra el elemento, intentar de nuevo en 100ms
        setTimeout(checkForRoot, 100);
      }
    };
    
    checkForRoot();
  }, []);

  const shouldUseGradient = () => {
    const shouldUse = gradientStartColor && gradientStartPosition && gradientColor && 
           gradientStartColor !== '' && gradientStartPosition !== '' && gradientColor !== '';
    
    return shouldUse;
  };

  const handleVideoPlay = () => {
    setIsVideoPlaying(true);
  };

  const handleVideoPause = () => {
    setIsVideoPlaying(false);
  };

  const isHospitalityWeekender = () => {
    const appLayout = document.querySelector('#app-layout') as HTMLElement;
    return appLayout?.getAttribute('data-festival') === 'hospitalityweekender';
  };

  const handleLineupClick = (e: React.MouseEvent) => {
    if (isHospitalityWeekender()) {
      e.preventDefault();
      setIsLineupModalOpen(true);
    }
  };

  const renderMedia = () => {
    // Case 1: Video only - show video instead of image
    if (videoSrc && !image) {
      return (
        <video 
          className="video" 
          src={videoSrc} 
          autoPlay 
          muted 
          loop 
          playsInline
          aria-label={`${festivalName} background video`}
          aria-describedby="video-description"
          onPlay={handleVideoPlay}
          onPause={handleVideoPause}
        />
      );
    }
    
    // Case 2: Video + Image - show video as background with image on top
    if (videoSrc && image) {
      return (
        <div className="video-container" role="region" aria-label="Hero media">
          <video 
            className="video" 
            src={videoSrc} 
            autoPlay 
            muted 
            loop 
            playsInline
            aria-label={`${festivalName} background video`}
            aria-describedby="video-description"
            onPlay={handleVideoPlay}
            onPause={handleVideoPause}
          />
          <div
            className="hero-image-overlay"
            style={{
              backgroundImage: isMobile
                ? `url(${image})`
                : shouldUseGradient()
                  ? `linear-gradient(to bottom, ${gradientStartColor} ${gradientStartPosition}, ${gradientColor}), url(${image})`
                  : `url(${image})`,
            }}
            aria-hidden="true"
          />
        </div>
      );
    }
    
    // Case 3: Image only (backwards compatible) - show image
    return (
      <div
        className="media"
        style={{
          backgroundImage: isMobile
            ? `url(${image})`
            : shouldUseGradient()
              ? `linear-gradient(to bottom, ${gradientStartColor} ${gradientStartPosition}, ${gradientColor}), url(${image})`
              : `url(${image})`,
        }}
        role="img"
        aria-label={`${festivalName} hero background image`}
      />
    );
  };

  const renderButtons = () => (
    <div className="button-group" role="group" aria-label="Hero call to action buttons">
      {ctaLabelSecondary && ctaLinkSecondary && (
        <Button
          href={ctaLinkSecondary}
          variant="secondary"
          id="cta-learn-more"
          data-event-category="CTA"
          data-event-action="Click"
          data-event-label={ctaLabelSecondary}
          rel="noopener noreferrer"
          aria-label={`${ctaLabelSecondary} - opens in new tab`}
          onClick={handleLineupClick}
        >
          {ctaLabelSecondary}
        </Button>
      )}
      <Button
        href={ctaLink}
        variant="primary"
        id="cta-get-tickets"
        data-event-category="CTA"
        data-event-action="Click"
        data-event-label={ctaLabel}
        rel="noopener noreferrer"
        aria-label={`${ctaLabel} - opens in new tab`}
      >
        {ctaLabel}
      </Button>
    </div>
  );

  return (
    <>
      <div
        className="floating-pill"
        data-event-category="Awareness"
        data-event-action="Click"
        data-event-label="Hero Floating Pill"
        role="complementary"
        aria-label="Festival information pill"
      >
        <FloatingPill
          festivalDates={festivalDates}
          festivalLocation={festivalLocation}
          favicon={favicon}
          position="fixed"
        />
      </div>

      <section
        className={isMobile ? 'hero-mobile' : 'hero'}
        data-event-category="Awareness"
        data-event-action="View"
        data-event-label="Hero"
        role="banner"
        aria-labelledby="hero-title"
        aria-describedby="hero-subtitle"
      >
        {/* Video status for screen readers */}
        {videoSrc && (
          <div id="video-description" className="sr-only">
            {isVideoPlaying ? "Background video is playing" : "Background video is paused"}
          </div>
        )}

        {!isMobile && <div className="heroGradient" aria-hidden="true"></div>}

        <div className="hero-media" role="region" aria-label="Hero media content">
          {renderMedia()}
        </div>

        <div className={isMobile ? 'textBox' : 'content'} role="main" aria-label="Hero content">
          <div className="logoBox" role="img" aria-label={`${festivalName} logo`}>
            <img
              loading="lazy"
              src={isMobile && logoMobile ? logoMobile : logo}
              alt={`${festivalName} festival logo`}
              className="logo"
              data-event-category="Awareness"
              data-event-action="Click"
              data-event-label="Hero Logo"
            />
          </div>

          <div className="textBox">
            <h1 
              id="hero-title" 
              className="textBoxTitle"
              aria-label={`${festivalName}: ${title}`}
            >
              {title}
            </h1>
            <div className="spacer-md"></div>
            <p 
              id="hero-subtitle" 
              className="textBoxSubtitle"
              aria-label={`Festival description: ${subtitle}`}
            >
              {subtitle}
            </p>
            <div className={isMobile ? 'spacer-lg' : 'spacer-md'}></div>

            <div
              data-event-category="Awareness"
              data-event-action="Click"
              data-event-label="Hero CTA Buttons"
              role="group"
              aria-label="Call to action buttons"
            >
              {renderButtons()}
            </div>
          </div>
        </div>
      </section>
      
      <LineupModal 
        isOpen={isLineupModalOpen} 
        onClose={() => setIsLineupModalOpen(false)}
        festival="hospitalityweekender"
      />
    </>
  );
}