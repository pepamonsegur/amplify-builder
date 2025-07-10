import './Legal.css';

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
  return (
    <div className="footer-legal">
      {legalLinks.map((link, i) => (
        <div key={i}>
          <a
            href={link.url}
            data-event-category="Engagement"
            data-event-action="Click"
            data-event-label={`Legal Link - ${link.label}`}
          >
            {link.label}
          </a>
          <div className="spacer-md"></div>
        </div>
      ))}
    </div>
  );
}