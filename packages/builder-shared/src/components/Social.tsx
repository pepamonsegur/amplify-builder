import './Social.css';
import type { SocialLink } from '../types';

const defaultSocialLinks: SocialLink[] = [
  { platform: 'instagram', url: 'https://www.instagram.com' },
  { platform: 'facebook', url: 'https://www.facebook.com' },
  { platform: 'tiktok', url: 'https://www.tiktok.com' },
];

type SocialLinksProps = {
  label?: string;
  socialLinks: SocialLink[];
};

export function SocialLinks({
  socialLinks = defaultSocialLinks,
  label = 'Follow us',
}: SocialLinksProps) {
  const renderIcon = (platform: string) => {
    switch (platform) {
      case 'instagram':
        return (
          <svg viewBox="0 0 24 24" className="icon" fill="currentColor" aria-hidden="true">
            <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm5.25-.75a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5z" />
          </svg>
        );
      case 'facebook':
        return (
          <svg viewBox="0 0 24 24" className="icon" fill="currentColor" style={{ transform: 'translateX(2%)' }} aria-hidden="true">
            <path d="M22 12c0-5.5-4.5-10-10-10S2 6.5 2 12c0 5 3.7 9.2 8.5 9.9v-7h-2.5v-2.9h2.5v-2.2c0-2.5 1.5-3.9 3.7-3.9 1.1 0 2.2.2 2.2.2v2.4h-1.2c-1.2 0-1.5.8-1.5 1.6v1.9h2.6l-.4 2.9h-2.2v7C18.3 21.2 22 17 22 12Z" />
          </svg>
        );
      case 'tiktok':
        return (
          <svg viewBox="0 0 24 24" className="icon" fill="currentColor" aria-hidden="true">
            <path d="M16.25 3h-3v10.5a2.5 2.5 0 1 1-2.5-2.5c.2 0 .4.03.6.07V8.5a5 5 0 1 0 5 5V8.3a8 8 0 0 0 3 .7V5.5a5.5 5.5 0 0 1-2.6-.6 5.6 5.6 0 0 1-1.5-1.4Z" />
          </svg>
        );
      case 'x':
      case 'twitter':
        return (
          <svg viewBox="0 0 24 24" className="icon" fill="currentColor" aria-hidden="true">
            <path d="M4 4h4l4.5 5.5L17 4h3l-6.5 7.5L21 20h-4l-4.5-5.5L7 20H4l6.5-7.5L4 4z" />
          </svg>
        );
      case 'youtube':
        return (
          <svg viewBox="0 0 24 24" fill="currentColor" className="icon" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M10 15.5V8.5L16 12L10 15.5Z" />
            <path fillRule="evenodd" clipRule="evenodd" d="M23 12C23 6.48 17.52 1 12 1C6.48 1 1 6.48 1 12C1 17.52 6.48 23 12 23C17.52 23 23 17.52 23 12ZM3 12C3 7.03 7.03 3 12 3C16.97 3 21 7.03 21 12C21 16.97 16.97 21 12 21C7.03 21 3 16.97 3 12Z" />
          </svg>
        );
      case 'telegram':
        return (
          <svg viewBox="0 0 24 24" className="icon" fill="currentColor" aria-hidden="true">
            <path d="M22 4.5L2 11.5l6.5 2.2L18 6.5l-7.8 9.2v3l3.2-3.8 5 3.8L22 4.5z" />
          </svg>
        );
      case 'soundcloud':
          return (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.246 10.437a3.796 3.796 0 00-.56.041 4.515 4.515 0 00-3.528-1.681c-.242 0-.478.022-.709.059a6.395 6.395 0 00-4.778-2.224A6.404 6.404 0 001.268 13.08 3.2 3.2 0 003.2 19.2h13.996a3.799 3.799 0 100-7.598z"/>
            </svg>
          );
      case 'spotify':
        return (
          <svg viewBox="0 0 24 24" className="icon" fill="currentColor" aria-hidden="true">
            <path d="M12 2A10 10 0 1 0 22 12 10 10 0 0 0 12 2zm4.4 14.5a.75.75 0 0 1-1.03.27c-2.82-1.73-6.38-2.13-10.57-1.16a.75.75 0 0 1-.33-1.46c4.58-1.05 8.55-.6 11.7 1.34a.75.75 0 0 1 .23 1.01zm1.3-3.2a.75.75 0 0 1-1.03.25c-3.25-2.05-8.22-2.65-12-1.45a.75.75 0 1 1-.47-1.43c4.22-1.4 9.8-.74 13.45 1.65a.75.75 0 0 1 .25 1zm.2-3.3c-3.72-2.2-9.87-2.4-13.37-1.3a.75.75 0 0 1-.46-1.44c4.02-1.28 10.77-1.05 14.88 1.55a.75.75 0 0 1-.75 1.29z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <div 
      className="footer-social"
      role="region"
      aria-label="Social media links"
    >
      {label && (
        <span 
          className="footer-label"
          id="social-links-label"
        >
          {label}
        </span>
      )}
      {label && <div className="spacer-md" />}
      <div 
        className="social-icons"
        role="group"
        aria-labelledby="social-links-label"
      >
        {socialLinks.map((link, index) => (
          <a
            key={index}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Follow us on ${link.platform} - opens in new tab`}
            className="social-link"
            data-event-category="Engagement"
            data-event-action="Click"
            data-event-label={`Social Link: ${link.platform}`}
          >
            {renderIcon(link.platform)}
            <span className="sr-only">{link.platform}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
