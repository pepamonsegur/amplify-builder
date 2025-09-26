import './Legal.css';
import { useCookieConsent } from "@/components/useCookieConsent";


export type LegalLink = {
  label: string;
  url: string;
};

export type LegalLinksProps = {
  legalLinks?: LegalLink[];
};

const defaultLegalLinks: LegalLink[] = [
  { label: 'Privacy Policy', url: '#' },
  { label: 'Contact Us', url: '#' },
];

export function LegalLinks({ legalLinks = defaultLegalLinks }: LegalLinksProps) {

  const { setShowSettings } = useCookieConsent();


  return (
    <div 
      className="footer-legal"
      role="region"
      aria-label="Legal links"
    >
      {legalLinks.map((link, i) => {
        const isCookieLink = /\bcookie\b/i.test(link.label) || /\bcookie\b/i.test(link.url);

        const handleClick = (e: React.MouseEvent) => {
          if (isCookieLink) {
            e.preventDefault(); // Prevent actual navigation
            setShowSettings(true); // Open cookie settings modal
          }
        };

        return (
          <div 
            key={i}
            className="legal-link-wrapper"
          >
            <a
              href={link.url}
              onClick={handleClick}
              data-event-category="Engagement"
              data-event-action="Click"
              target="_blank"
              rel="noopener noreferrer"
              data-event-label={`Legal Link - ${link.label}`}
              aria-label={`${link.label} - ${isCookieLink ? 'opens cookie settings' : 'opens in new tab'}`}
              className="legal-link"
            >
              {link.label}
            </a>
            <div className="spacer-md" />
          </div>
        );
      })}
    </div>
  );
}