import Accordion from "@/components/Accordion";
import ArtistCarousel from "@/components/ArtistCarrousel";
import Countdown from "@/components/Countdown";
import "@/components/Footer.css";
import { Hero } from "@/components/Hero";
import HighlightsCarousel from "@/components/HighlightsCarrousel";
import { Layout } from "@/components/Layout";
import { LegalLinks } from "@/components/Legal";
import { MapComponent } from "@/components/Map";
import { SocialLinks } from "@/components/Social";
import TicketCarousel from "@/components/TicketCarousel";
import TikTokCarousel from "@/components/TikTokCarrousel";
import BuilderPage from "@/components/BuilderPage";
import "@/styles/global.css";
import type { FestivalConfig } from "@/types";
import "./tokens_light.css";
import configJson from "@/configs/template-en.json";
import { adjustImagePathsInConfig } from "@/utils/imagePaths";

const config = adjustImagePathsInConfig(configJson) as unknown as FestivalConfig;

const festival = "template";

export default function BuilderTemplate() {
  return (
    <div
      className={`festival-theme-template ${festival}`}
      data-festival={festival}
    >
      <Layout config={config}>
        {/* Builder.io page - this will render the visual page builder content */}
        <BuilderPage 
          model="page" 
          url={window.location.pathname}
          // You can pass custom data to Builder
          data={{
            festival: festival,
            config: config
          }}
        />
        
        {/* Fallback content if Builder page is not found */}
        <div className="fallback-content">
          <Hero {...config.hero} />

          <div className="spacer-xxl" />
          <div className="container" data-event-label="Highlights">
            <HighlightsCarousel
              title={config.highlightsTitle}
              highlights={config.highlights}
            />
          </div>

          <div className="spacer-xxl" />
          <div className="container" data-event-label="Lineup">
            <ArtistCarousel {...config.artistSlider} />
          </div>

          <div className="spacer-xxl" />
          <div className="container" data-event-label="Tickets">
            {config.tickets && <TicketCarousel {...config.tickets} />}
          </div>

          <div className="spacer-xxl" />
          {config.map && <MapComponent {...config.map} />}

          <div className="spacer-xxl" />
          {config.tiktok && (
            <div className="container" data-event-label="TikTok">
              <TikTokCarousel {...config.tiktok} />
            </div>
          )}

          <footer className="footer">
            <div
              className="container"
              data-event-category="Awareness"
              data-event-action="View"
              data-event-label="Countdown and FAQ"
            >
              <div className="footer-grid">
                <div
                  className="footer-left"
                  data-event-category="Awareness"
                  data-event-action="View"
                  data-event-label="Countdown"
                >
                  <Countdown {...config.countdown} />
                </div>

                <div
                  className="footer-right footer-faqs"
                  data-event-category="Awareness"
                  data-event-action="View"
                  data-event-label="FAQs"
                >
                  <div className="spacer-xxl"></div>
                  <h3 className="footer-title">FAQ</h3>
                  <div className="spacer-xl"></div>
                  <Accordion faqs={config.faqs} />
                </div>
              </div>
            </div>

            <div className="spacer-xxl" />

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
          </footer>
        </div>
      </Layout>
    </div>
  );
}
