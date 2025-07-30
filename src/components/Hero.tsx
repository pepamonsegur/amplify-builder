import './Hero.css';
import { useEffect, useState } from 'react';
import { Button } from '@/design-system';
import { Icon } from '@/design-system/Icons';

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

  const renderFloatingPill = () => {
    const handleScrollToMap = () => {
      const target = document.querySelector('#map');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    };
  
    return (
      <div className="floatingPill">
        <div className="floatingPillContainer">
          {favicon && (
            <div className="favicon-container">
              <img loading="lazy" src={favicon} alt="Favicon" className="favicon" />
            </div>
          )}
          <div className="floatingPillItem">
            <Icon name="Calendar" className="icon icon-body" />
            <div>{festivalDates}</div>
          </div>
  
          {/* Just enhance this div without changing structure */}
          <div
            className="floatingPillItem"
            role="button"
            tabIndex={0}
            onClick={handleScrollToMap}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleScrollToMap();
              }
            }}
            style={{ cursor: 'pointer' }}
            data-event-category="Navigation"
            data-event-action="Click"
            data-event-label="FloatingPill: Location"
          >
            <Icon name="MapPin" className="icon icon-body" />
            <div className="font-bold">{festivalLocation}</div>
          </div>
        </div>
      </div>
    );
  };

  const shouldUseGradient = () => {
    const shouldUse = gradientStartColor && gradientStartPosition && gradientColor && 
           gradientStartColor !== '' && gradientStartPosition !== '' && gradientColor !== '';
    
    return shouldUse;
  };

  const renderMedia = () => {
    
    return videoSrc ? (
      <video className="video" src={videoSrc} autoPlay muted loop playsInline />
    ) : (
      <div
        className="media"
        style={{
          backgroundImage: isMobile
            ? `url(${image})`
            : shouldUseGradient()
              ? `linear-gradient(to bottom, ${gradientStartColor} ${gradientStartPosition}, ${gradientColor}), url(${image})`
              : `url(${image})`,
        }}
      />
    );
  };

    const renderButtons = () => (
      <div className="button-group">
        {ctaLabelSecondary && ctaLinkSecondary && (
          <Button
            href={ctaLinkSecondary}
            variant="secondary"
            id="cta-learn-more"
            data-event-category="CTA"
            data-event-action="Click"
            data-event-label={ctaLabelSecondary}
            rel="noopener noreferrer"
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
        >
          {ctaLabel}
        </Button>
      </div>
    );

  return (
    <section
      className={isMobile ? 'hero-mobile' : 'hero'}
      data-event-category="Awareness"
      data-event-action="View"
      data-event-label="Hero"
    >
      <div
        className="floating-pill"
        data-event-category="Awareness"
        data-event-action="Click"
        data-event-label="Hero Floating Pill"
      >
        {renderFloatingPill()}
      </div>

      {!isMobile && <div className="heroGradient"></div>}

      <div className="hero-media">{renderMedia()}</div>

      <div className={isMobile ? 'textBox' : 'content'}>
        <div className="logoBox">
          <img
            loading="lazy"
            src={isMobile && logoMobile ? logoMobile : logo}
            alt={festivalName}
            className="logo"
            data-event-category="Awareness"
            data-event-action="Click"
            data-event-label="Hero Logo"
          />
        </div>

        <div className="textBox">
          <h1 className="textBoxTitle">{title}</h1>
          <div className="spacer-md"></div>
          <p className="textBoxSubtitle">{subtitle}</p>
          <div className={isMobile ? 'spacer-lg' : 'spacer-md'}></div>

          <div
            data-event-category="Awareness"
            data-event-action="Click"
            data-event-label="Hero CTA Buttons"
          >
            {renderButtons()}
          </div>
        </div>
      </div>
    </section>
  );
}