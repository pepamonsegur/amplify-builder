import "./hospitality.css";
import "./TermsConditions.css";
import "@/styles/global.css";
import "@/components/Footer.css";
import { Layout } from "@/components/Layout";
import { SocialLinks } from "@/components/Social";
import { LegalLinks } from "@/components/Legal";
import configJson from "@/configs/hospitality-en.json";
import { adjustImagePathsInConfig } from "@/utils/imagePaths";
import type { FestivalConfig } from "@/types";
import { Button } from "@/design-system";

const config = adjustImagePathsInConfig(configJson) as unknown as FestivalConfig;
const festival = "hospitality";

export default function HospitalityTermsConditions() {
  return (
    <div
      className={`festival-theme-template ${festival}`}
      data-festival={festival}
      id="app-layout"
    >
      <Layout config={config}>
        {/* Header with logo */}
        <section className="static-page-header">
          <div className="container">
            <div className="static-page-logo-container">
              <img
                src={config.hero?.logo}
                alt={`${config.hero?.festivalName} logo`}
                className="static-page-logo"
              />
            </div>
            <div className="spacer-lg"></div>
            <h1 className="static-page-title">TERMS & CONDITIONS</h1>
            <p>
                  <strong>Version:</strong> March 2025<br/>
                  These terms supersede all previous versions.
            </p>
          </div>
        </section>

        {/* Terms content */}
        <section className="static-page-content">
          <div className="container">
            <div className="static-page-text">
              <h2 className="static-page-subtitle">About Us</h2>
              <p>
                Hospitality on the Beach is a destination music festival curated by HospitalityDnB, one of the world's leading drum & bass brands.
              </p>
              <p>
                Event operations and ticketing are managed by Hospitality D&B Events Ltd, now part of Undivide Ltd.
              </p>

              <div className="spacer-xl" />
              
              <p><b>Company Details:</b></p>
              <ul>
                <li>Event Operator: Hospitality D&B Events Ltd</li>
                <li>Company Number: GB 10037470</li>
                <li>Operational Address: Mix, Unit 3C.03, Rich, 35-47 Bethnal Grn Rd, London E1 6LA</li>
                <li>General Enquiries: <a href="mailto:info@hospitalityeventsltd.com">info@hospitalityeventsltd.com</a></li>
                <li>Bookings/Festival Support: <a href="mailto:info@hospitalityonthebeach.com">info@hospitalityonthebeach.com</a></li>
              </ul>
              
              <p>
                By completing a booking or using our platform, you agree to these Terms & Conditions.
                If you do not agree, please do not proceed with your booking.
              </p>

              <div className="spacer-xl" />

              <h2 className="static-page-subtitle">Privacy & Data Protection</h2>
              <p>
                We take your privacy seriously. When using our platforms, websites, products or services, your data is handled in accordance with our Privacy & Cookies Policy (effective 11.03.25).
              </p>

              <div className="spacer-xl" />
              
              <p><b>Data Controller:</b></p>
              <p>
                Undivide Ltd (including HospitalityDnB)
              </p>
              
              <p><b>Registered Address:</b></p>
              <div className="static-page-address-block">
                <p>
                  Undivide Ltd, Thomas Harris<br/>
                  1929 Shop, Merton Abbey Mills<br/>
                  18 Watermill Way, London, SW19 2RD, United Kingdom<br/>
                  Contact: <a href="mailto:info@hospitalityeventsltd.com">info@hospitalityeventsltd.com</a>
                </p>
              </div>
              
              <p>
                By using our services, you agree to the terms of this policy.
              </p>  

              <div className="spacer-xl" />

              <h2 className="static-page-subtitle">Quick Summary</h2>
              <ul>
                <li>All bookings are final and non-refundable.</li>
                <li>Payment plans are available – but still non-refundable once paid.</li>
                <li>You agree to these terms when you book.</li>
                <li>We recommend travel insurance (cancellation, illness, repatriation).</li>
              </ul>
              <div className="spacer-md" />
              <h2 className="static-page-heading">1. Contract for Services</h2>
              <p>
                A booking is an offer to buy services and becomes a contract once confirmed by us in writing.
              </p>
              <p>
                All bookings are subject to these terms.
              </p>
              <p>
                Our website is powered by Easol Travel Ltd, but your contract is with Hospitality D&B Events Ltd.
              </p>
              <div className="spacer-md" />

              <h2 className="static-page-heading">2. Your Responsibilities</h2>
              <p>By booking, you agree to:</p>
              <ul>
                <li>Provide accurate personal and booking information.</li>
                <li>Be 18+ and ensure others in your party meet all eligibility requirements.</li>
                <li>Take care of your travel documents, insurance, and belongings.</li>
                <li>Inform us promptly if anything changes.</li>
              </ul>
              <p>
                We are not responsible for lost items, incorrect info, or missed travel due to incomplete documents.
              </p>

              <div className="spacer-md" />

              <h2 className="static-page-heading">3. Prices & Payments</h2>
              <p>
                Prices are listed on the website but may change due to currency or supplier updates.
              </p>
              <p>
                We reserve the right to fix pricing errors even after booking.
              </p>
              <p>
                Payment must be made in full or via an instalment plan by the specified deadline.
              </p>
              <p>
                Local taxes, visas, personal expenses, etc. are not included unless clearly stated.
              </p>
            

              
              <p><b>Platform & Processing Fees: </b>
                Any refunds, if permitted, will exclude platform, processing, or transaction fees. These are non-refundable.
              </p>
              <div className="spacer-md" />

              <h2 className="static-page-heading">4. Cancellations & Refunds</h2>

              <div className="spacer-md" />

              <p><b>By You:</b></p>
              <ul>
                <li>All bookings are final.</li>
                <li>Cancellations must be requested in writing and may be declined.</li>
                <li>If a refund is approved, it will exclude platform and processing fees.</li>
              </ul>
            
              <p><b>By Us:</b></p>
              <ul>
                <li>We may cancel for operational reasons or unforeseen circumstances.</li>
                <li>We may offer an alternative or a refund (minus fees).</li>
              </ul>

              <div className="spacer-md" />

              <h2 className="static-page-heading">5. Changes to Services</h2>
              <p>If we need to make changes, you may:</p>
              <ul>
                <li>Accept the change</li>
                <li>Cancel and receive a refund (minus fees)</li>
                <li>Switch to an alternative if offered</li>
              </ul>
              
              <p><b>Examples of significant changes:</b></p>
              <ul>
                <li>Major change of location or venue</li>
                <li>Cancellation of headline acts</li>
                <li>Accommodation change to a different city</li>
                <li>Entire festival cancellation</li>
              </ul>

              <div className="spacer-md" />

              <h2 className="static-page-heading">6. Extraordinary Circumstances (Force Majeure)</h2>
              <p>We are not liable for cancellations or disruptions due to events outside our control such as:</p>
              <ul>
                <li>Natural disasters</li>
                <li>War or political unrest</li>
                <li>Government restrictions</li>
                <li>Epidemics/pandemics</li>
                <li>Airline/transport disruptions</li>
              </ul>
              <p>
                We strongly recommend travel insurance that covers these situations.
              </p>

              <div className="spacer-md" />

              <h2 className="static-page-heading">7. Legal & Liability</h2>
              <p>
                We are only liable for losses resulting from our direct negligence.
              </p>
              <p>
                We are not liable for third-party issues, lost belongings, or non-compliance with travel requirements.
              </p>
              <p>
                Complaints must be submitted in writing within 30 days of your trip ending.
              </p>

              <div className="spacer-md" />

              <h2 className="static-page-heading">8. Intellectual Property</h2>
              <p>
                All website content, logos, and branding belong to Hospitality D&B Events Ltd and/or Undivide Ltd.
                You may not copy, sell, or distribute any content without permission.
              </p>

              <div className="spacer-md" />

              <h2 className="static-page-heading">9. Governing Law</h2>
              <p>
                These terms are governed by the laws of England and Wales.
                All disputes will be handled in English courts.
              </p>

              <div className="spacer-sm" />

              <h2 className="static-page-heading">10. Package Travel Regulations</h2>
              <p>
                If your booking qualifies as a Package Holiday under UK law, additional protections apply.
                See Appendix 1 (available on request or on our website) for details.
              </p>

              <div className="static-page-footer-info">
                <p>
                  <strong>Questions?</strong> Email us at <a href="mailto:info@hospitalityonthebeach.com">info@hospitalityonthebeach.com</a> – we're happy to help.
                </p>
              </div>

              {/* Back to Home Button */}
              <div className="static-page-button-container">
                <Button
                  variant="secondary"
                  href="/"
                  data-event-category="Navigation"
                  data-event-action="Click"
                  data-event-label="Back to Home from Terms"
                  aria-label="Back to Hospitality on the Beach home page"
                >
                  Back to Home
                </Button>
              </div>
            </div>
          </div>
        </section>

        <div className="spacer-xxl" />

        {/* Footer - same as main page */}
        <footer className="footer">
          <div
            className="container"
            data-event-category="Awareness"
            data-event-action="View"
            data-event-label="Footer Links"
          >
            <div className="footer-grid">
              <SocialLinks
                socialLinks={config.social?.links ?? []}
                label={config.social?.label}
              />
              {config.legal && <LegalLinks legalLinks={config.legal} />}
            </div>
          </div>

          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
        </footer>
      </Layout>
    </div>
  );
}
