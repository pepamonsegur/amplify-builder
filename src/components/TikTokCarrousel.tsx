import SliderWrapper from './SliderWrapper';

type TikTokItem = {
  embedUrl: string;
};

type TikTokCarouselProps = {
  headline?: string;
  title?: string;
  subtitle?: string;
  videos?: TikTokItem[];
};

const defaultVideos: TikTokItem[] = [
  { embedUrl: 'https://www.tiktok.com/embed/v2/7353460128346271018' },
  { embedUrl: 'https://www.tiktok.com/embed/v2/7353468914566619906' },
  { embedUrl: 'https://www.tiktok.com/embed/v2/7353468914566619906' },
  { embedUrl: 'https://www.tiktok.com/embed/v2/7353468914566619906' },
  { embedUrl: 'https://www.tiktok.com/embed/v2/7353475419619357983' }
];

export default function TikTokCarousel({
  headline = 'Festival Moments from TikTok',
  title = 'I am a title',
  subtitle = 'I am a subtitle',
  videos
}: TikTokCarouselProps) {
  const videosToRender = videos?.length ? videos : defaultVideos;

  return (
    <div className="container padding-section-medium padding-global">
      <div className="spacer-xl" />
      {headline && <h2 className="h2 text-color-action-content uppercase">{headline}</h2>}
      {title && <h2 className="h5 text-color-action-content">{title}</h2>}
      {subtitle && <p className="text-color-action-content">{subtitle}</p>}
      <div className="spacer-xl" />

      <SliderWrapper
        items={videosToRender}
        breakpoints={{
          640: { slidesPerView: 1.2 },
          1024: { slidesPerView: 2.5 }
        }}
        renderItem={(item, index) => (
          <div key={index} className="card">
            <iframe
              src={item.embedUrl}
              allow="autoplay; encrypted-media"
              allowFullScreen
              loading="lazy"
              width="100%"
              height="600"
              style={{ borderRadius: 12 }}
            ></iframe>
          </div>
        )}
      />
    </div>
  );
}
