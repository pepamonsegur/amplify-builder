import './Social.css';

type SocialLink = {
  platform: 'instagram' | 'facebook' | 'tiktok';
  url: string;
};

type SocialLinksProps = {
  socialLinks?: SocialLink[];
  label?: string;
};

const defaultSocialLinks: SocialLink[] = [
  { platform: 'instagram', url: 'https://www.instagram.com' },
  { platform: 'facebook', url: 'https://www.facebook.com' },
  { platform: 'tiktok', url: 'https://www.tiktok.com' },
];

export function SocialLinks({
  socialLinks = defaultSocialLinks,
  label = 'Follow us',
}: SocialLinksProps) {
  const renderIcon = (platform: string) => {
    switch (platform) {
      case 'instagram':
        return (
          <svg viewBox="0 0 24 24" className="icon" fill="currentColor">
            <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-.75a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5z" />
          </svg>
        );
      case 'facebook':
        return (
          <svg viewBox="0 0 24 24" className="icon" fill="currentColor" style={{ transform: 'translateX(2%)' }}>
            <path d="M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 5 3.7 9.2 8.5 9.9v-7h-2.5v-2.9h2.5v-2.2c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.5.8-1.5 1.6v1.9h2.6l-.4 2.9h-2.2v7C18.3 21.2 22 17 22 12Z" />
          </svg>
        );
      case 'tiktok':
        return (
          <svg viewBox="0 0 24 24" className="icon" fill="currentColor">
            <path d="M16.25 3h-3v10.5a2.5 2.5 0 1 1-2.5-2.5c.2 0 .4.03.6.07V8.5a5 5 0 1 0 5 5V8.3a8 8 0 0 0 3 .7V5.5a5.5 5.5 0 0 1-2.6-.6 5.6 5.6 0 0 1-1.5-1.4Z" />
          </svg>
        );
      case 'x':
      case 'twitter':
        return (
          <svg viewBox="0 0 24 24" className="icon" fill="currentColor">
            <path d="M4 4h4l4.5 5.5L17 4h3l-6.5 7.5L21 20h-4l-4.5-5.5L7 20H4l6.5-7.5L4 4z" />
          </svg>
        );
      case 'youtube':
        return (
          <svg viewBox="0 0 24 24" className="icon" fill="currentColor">
            <path d="M10 15.5l6-3.5-6-3.5v7zm12-6.2s-.2-1.6-.8-2.3c-.8-.8-1.7-.8-2.1-.9-3-.2-7.5-.2-7.5-.2s-4.5 0-7.5.2c-.4 0-1.3.1-2.1.9C1.2 7.7 1 9.3 1 9.3S1 10.9 1 12.5v1.1c0 1.6.2 3.2.8 3.9.8.8 1.8.8 2.3.9 1.7.2 7.1.2 7.1.2s4.5 0 7.5-.2c.4 0 1.3-.1 2.1-.9.6-.6.8-2.2.8-3.8v-1.2c.1-1.5-.1-3.1-.1-3.1z" />
          </svg>
        );
      case 'telegram':
        return (
          <svg viewBox="0 0 24 24" className="icon" fill="currentColor">
            <path d="M22 4.5L2 11.5l6.5 2.2L18 6.5l-7.8 9.2v3l3.2-3.8 5 3.8L22 4.5z" />
          </svg>
        );
      case 'spotify':
        return (
          <svg viewBox="0 0 24 24" className="icon" fill="currentColor">
            <path d="M12 2A10 10 0 1 0 22 12 10 10 0 0 0 12 2zm4.4 14.5a.75.75 0 0 1-1.03.27c-2.82-1.73-6.38-2.13-10.57-1.16a.75.75 0 0 1-.33-1.46c4.58-1.05 8.55-.6 11.7 1.34a.75.75 0 0 1 .23 1.01zm1.3-3.2a.75.75 0 0 1-1.03.25c-3.25-2.05-8.22-2.65-12-1.45a.75.75 0 1 1-.47-1.43c4.22-1.4 9.8-.74 13.45 1.65a.75.75 0 0 1 .25 1zm.2-3.3c-3.72-2.2-9.87-2.4-13.37-1.3a.75.75 0 0 1-.46-1.44c4.02-1.28 10.77-1.05 14.88 1.55a.75.75 0 0 1-.75 1.29z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div className="footer-social">
      <span className="footer-label">{label}</span>
      <div className="spacer-md"></div>
      <div className="social-icons">
        {socialLinks.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.platform}
            data-event-category="Engagement"
            data-event-action="Click"
            data-event-label={`Social Link: ${link.platform}`}
          >
            {renderIcon(link.platform)}
          </a>
        ))}
      </div>
    </div>
  );
}