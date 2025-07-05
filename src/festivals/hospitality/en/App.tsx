import "./hospitality.css";
import "../../../styles/global.css";
import "../../../components/Footer.css";
import { useState, useEffect } from "react";
import { Layout } from "../../../components/Layout";
import { Hero } from "../../../components/Hero";
import { OneTicket } from "../../../components/OneTicket";
import TikTokCarousel from "../../../components/TikTokCarrousel";
import TransportCarousel from "../../../components/TransportCarrousel";
import HighlightStairs from "../../../components/HighlightStairs";
import Accordion from "../../../components/Accordion";
import Countdown from "../../../components/Countdown";
import { MapComponent } from "../../../components/Map";
import { SocialLinks } from "../../../components/Social";
import { LegalLinks } from "../../../components/Legal";
import AccommodationCarousel from "../../../components/AccommodationsCarrousel";
import { InfoBlock } from "../../../components/InfoBlock";
import type { FestivalConfig } from "../../../types";
import { fetchAirtableConfig } from "../../../../utils/fetchAirtableConfig";
import { AccommodationModal } from "../../../components/AccommodationModal";

const festival = "hospitality";

export default function Hospitality() {
  const [config, setConfig] = useState<FestivalConfig | null>(null);

  const [isAccommodationModalOpen, setIsAccommodationModalOpen] = useState(false);

  useEffect(() => {
    const lang =
      location.pathname
        .split("/")
        .filter((p) => p !== festival)
        .pop() || "en";
    fetchAirtableConfig(festival, lang).then(setConfig);
  }, []);

  if (!config) return null;

  return (
    <div
      className={`festival-theme-template ${festival}`}
      data-festival={festival}
    >
      <Layout config={config}>
        <Hero {...config.hero} favicon={config.favicon} />

        <div className="container" data-event-label="Highlights">
          <HighlightStairs
            title={config.highlightsTitle}
            highlights={config.highlights}
          />
        </div>

        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="container" data-event-label="Tickets">
          {config.tickets && <OneTicket {...config.tickets} />}
        </div>

        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="container" data-event-label="Accommodations">
          <AccommodationCarousel accommodations={config.accommodations} />
        </div>

        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        {config.map && <MapComponent {...config.map} />}

        <div className="spacer-xxl" />
        <div className="container" data-event-label="Info Blocks">
          {config.infoBlocks && <InfoBlock infoBlocks={config.infoBlocks} />}
        </div>

        {config.accommodations?.[0] && (
        <AccommodationModal
          isOpen={isAccommodationModalOpen}
          onClose={() => setIsAccommodationModalOpen(false)}
          onShopClick={() => window.open('https://yourshop.com', '_blank')}
          accommodation={config.accommodations?.[0] ?? undefined}
        />
        )}

        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="container" data-event-label="Transport">
          <TransportCarousel {...config.transport} />
        </div>

        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        {config.tiktok && (
          <div className="container" data-event-label="TikTok">
            <TikTokCarousel
              headline={config.tiktok.headline}
              videos={config.tiktok.videos}
            />
          </div>
        )}

        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="spacer-xxl" />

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
                <Countdown
                  target={config.countdown?.target}
                  labels={config.countdown?.labels}
                  title={config.countdown?.title}
                  logoMobile={config.hero?.logoMobile}
                />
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
      </Layout>
    </div>
  );
}
