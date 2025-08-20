import { useEffect } from 'react';
import SliderWrapper from './SliderWrapper';
import './Carrousel.css';

type TikTokItem = {
  embedUrl: string;
};

type TikTokCarouselProps = {
  headline?: string;
  subtitle?: string;
  videos?: TikTokItem[];
};

const defaultVideos: TikTokItem[] = [
  { embedUrl: 'https://www.tiktok.com/@ddlovato/video/7481747639336176939' },         // Demi Lovato
  { embedUrl: 'https://www.tiktok.com/@sambucha/video/7306188735383620906' },         // Zach King (más visto)
  { embedUrl: 'https://www.tiktok.com/@jordynnehahn/video/...' },                    // Trending vídeo
  { embedUrl: 'https://www.tiktok.com/@someuser/video/6718335390845095173' },         // Ejemplo oEmbed
  { embedUrl: 'https://www.tiktok.com/@scout2015/video/6718335390845095173' }         // Repetido de ejemplo de dev docs
];

export default function TikTokCarousel({
  headline = 'Festival Moments from TikTok',
  subtitle,
  videos
}: TikTokCarouselProps) {
  const videosToRender = videos?.length ? videos : defaultVideos;

  useEffect(() => {
    if (!document.querySelector('script[src="https://www.tiktok.com/embed.js"]')) {
      const script = document.createElement('script');
      script.src = 'https://www.tiktok.com/embed.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className="tiktok-carousel">
      <div className="spacer-xxl" />

      {headline && <h2 className="TikTokCarrousel-textBoxTitle">{headline}</h2>}
      {subtitle && (
        <p className="TikTokCarrousel-textBoxSubtitle">{subtitle}</p>
      )}
      <div className="spacer-xxl" />

      <SliderWrapper
        items={videosToRender}
        slidesPerView={1}
        breakpoints={{
          0: { slidesPerView: 1.1 },        // mobile muy pequeño (< 400px)
          400: { slidesPerView: 1.2 },    // mobile pequeño (400-480px)
          480: { slidesPerView: 1.5 },    // mobile grande (480-640px)
          640: { slidesPerView: 2 },      // tablet vertical (640-768px)
          768: { slidesPerView: 3 },      // tablet horizontal (768-1024px)
          1024: { slidesPerView: 3 },     // desktop chico (1024-1280px)
        }}
        renderItem={(item, index) => {
          const { cite, videoId } = parseTikTokUrl(item.embedUrl);

          return (
            <div
              key={index}
              className="card"
              data-event-category="Engagement"
              data-event-action="Click"
              data-event-label={`TikTok Video ${index + 1}`}
            >
              <blockquote
                className="tiktok-embed"
                cite={cite}
                data-video-id={videoId}
                style={{ maxWidth: '100%' }}
              >
                <section> </section>
              </blockquote>
            </div>
          );
        }}
      />
    </div>
  );
}

function parseTikTokUrl(url: string): { cite: string; videoId: string } {
  const embeddedMatch = url.match(/embed\/v2\/(\d+)/);
  const standardMatch = url.match(/tiktok\.com\/@[\w.-]+\/video\/(\d+)/);

  if (embeddedMatch) {
    return {
      cite: `https://www.tiktok.com/@placeholder/video/${embeddedMatch[1]}`, // TikTok needs full URL with @user, so we fake it
      videoId: embeddedMatch[1]
    };
  }

  if (standardMatch) {
    return {
      cite: url,
      videoId: standardMatch[1]
    };
  }

  return {
    cite: url,
    videoId: ''
  };
}