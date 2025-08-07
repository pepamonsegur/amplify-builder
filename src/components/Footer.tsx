import './Footer.css';
import type { SocialLink } from '@/types';

type LegalLink = {
  label: string;
  url: string;
};

type FooterProps = {
  socialLinks?: SocialLink[];
  legalLinks?: LegalLink[];
  label?: string;
};

const defaultSocialLinks: SocialLink[] = [
  { platform: 'instagram', url: 'https://www.instagram.com' },
  { platform: 'facebook', url: 'https://www.facebook.com' },
  { platform: 'tiktok', url: 'https://www.tiktok.com' },
];

const defaultLegalLinks: LegalLink[] = [
  { label: 'Privacy Policy', url: '#' },
  { label: 'Contact Us', url: '#' },
];

export default function Footer({
  socialLinks = defaultSocialLinks,
  legalLinks = defaultLegalLinks,
  label = 'Follow us',
}: FooterProps) {
  const renderIcon = (platform: string) => {
    switch (platform) {
      case 'instagram':
        return (
          <svg viewBox="0 0 24 24" className="icon" aria-hidden="true">
            <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5A4.25 4.25 0 0 0 7.75 20.5h8.5A4.25 4.25 0 0 0 20.5 16.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5ZM12 7a5 5 0 1 1 0 10a5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7a3.5 3.5 0 0 0 0-7Zm4.75-2.75a.75.75 0 1 1 0 1.5a.75.75 0 0 1 0-1.5Z" />
          </svg>
        );
      case 'facebook':
        return (
          <svg viewBox="0 0 24 24" className="icon" aria-hidden="true">
            <path d="M14.5 3h-2.5c-2.5 0-4 1.3-4 3.5v2H6v3h2v9h3v-9h2.2l.3-3H11V7c0-.6.2-1 .9-1H14.5V3Z" />
          </svg>
        );
      case 'tiktok':
        return (
          <svg viewBox="0 0 24 24" className="icon" aria-hidden="true">
            <path d="M15.25 3H13v10.5a2.5 2.5 0 1 1-2.5-2.5c.17 0 .34.02.5.05V8.93a6 6 0 1 0 6 5.57v-5.3c.56.47 1.23.83 2 .99v-2.2a3.5 3.5 0 0 1-3.5-3.5Z" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <footer 
      className="footer"
      role="contentinfo"
      aria-label="Site footer"
    >
      <div className="footer-content">
        <div 
          className="footer-social"
          role="region"
          aria-label="Social media links"
        >
          <span 
            className="footer-label"
            id="social-label"
          >
            {label}
          </span>
          <div className="spacer-md"></div>
          <div 
            className="social-icons"
            role="group"
            aria-labelledby="social-label"
          >
            {socialLinks.map((link, index) => (
              <a 
                key={index} 
                href={link.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                aria-label={`Follow us on ${link.platform} - opens in new tab`}
                className="social-link"
              >
                {renderIcon(link.platform)}
                <span className="sr-only">{link.platform}</span>
              </a>
            ))}
          </div>
        </div>

        <div 
          className="footer-legal"
          role="region"
          aria-label="Legal links"
        >
          {legalLinks.map((link, i) => (
            <div key={i} className="legal-link-wrapper">
              <a 
                href={link.url}
                aria-label={`${link.label} - ${link.url === '#' ? 'coming soon' : 'opens in new tab'}`}
              >
                {link.label}
              </a>
              <div className="spacer-md"></div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}
