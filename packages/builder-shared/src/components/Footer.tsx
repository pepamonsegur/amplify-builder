import React from 'react';

interface SocialLink {
  platform: string;
  url: string;
  label?: string;
}

interface LegalLink {
  text: string;
  url: string;
}

interface FooterProps {
  socialLinks?: SocialLink[];
  legalLinks?: LegalLink[];
  copyrightText?: string;
}

export const Footer: React.FC<FooterProps> = ({
  socialLinks = [],
  legalLinks = [],
  copyrightText = '© 2024 Festival Name. All rights reserved.'
}) => {
  return (
    <footer className="footer">
      <div className="footer-content">
        {socialLinks.length > 0 && (
          <div className="social-links">
            <h4>Follow Us</h4>
            <div className="social-icons">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label || link.platform}
                >
                  {link.platform}
                </a>
              ))}
            </div>
          </div>
        )}
        
        {legalLinks.length > 0 && (
          <div className="legal-links">
            {legalLinks.map((link, index) => (
              <a key={index} href={link.url}>
                {link.text}
              </a>
            ))}
          </div>
        )}
        
        <div className="copyright">
          <p>{copyrightText}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;