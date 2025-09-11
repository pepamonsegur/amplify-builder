import "./hospitalityweekender.css";
import "@/styles/global.css";
import "@/components/Footer.css";
import { useEffect } from "react";
import { Layout } from "@/components/Layout";
import { Hero } from "@/components/Hero";
import { OneTicket } from "@/components/OneTicket";
import TikTokCarousel from "@/components/TikTokCarrousel";
import TransportCarousel from "@/components/TransportCarrousel";
import HighlightStairs from "@/components/HighlightStairs";
import Accordion from "@/components/Accordion";
import Countdown from "@/components/Countdown";
import { MapComponent } from "@/components/Map";
import { SocialLinks } from "@/components/Social";
import { LegalLinks } from "@/components/Legal";
import AccommodationCarousel from "@/components/AccommodationsCarrousel";
import ArtistCarousel from "@/components/ArtistCarrousel";
import { InfoBlock } from "@/components/InfoBlock";
import FloatingCTA from "@/components/FloatingCTA";
import configJson from "@/configs/hospitalityweekender-en.json";
import { adjustImagePathsInConfig } from "@/utils/imagePaths";
import type { FestivalConfig, Accommodation } from "@/types";

const config = adjustImagePathsInConfig(configJson) as unknown as FestivalConfig;
const festival = "hospitalityweekender";

export default function HospitalityWeekender() {
  useEffect(() => {
    const tickets =
      (config.tickets && Array.isArray(config.tickets.tickets) ? config.tickets.tickets : []) ||
      (config.oneTicket && Array.isArray(config.oneTicket.tickets) ? config.oneTicket.tickets : []) ||
      [];

    const hasVivenuTicket =
      Array.isArray(tickets) &&
      tickets.some((ticket: { url?: string }) => ticket && typeof ticket === 'object' && 'url' in ticket && !!ticket.url);

    if (!hasVivenuTicket) return;

    const script = document.createElement('script');
    script.src = 'https://vivenu.com/web/deliver/js/v1/embed.js';
    script.type = 'text/javascript';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (

    
    <div
      className={`festival-theme-template ${festival}`}
      data-festival={festival}
      id="app-layout"
    >
      <Layout config={config}>
          <Hero {...config.hero} favicon={config.favicon} />

        <div className="highlights-hospitalityweekender">
        <div className="hero-hospitalityweekender-cloud-peach"> </div>
          <div className="container" data-event-label="Highlights" id="highlights">
            <HighlightStairs
              title={config.highlightsTitle}
              highlights={config.highlights}
            />
          </div>
        </div>

        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="tickets-hospitalityweekender">
          <div className="hero-hospitalityweekender-cloud-pink"> </div>
          <div className="hero-hospitalityweekender-cloud-light-pink"> </div>
          <div className="container" data-event-label="Tickets" id="tickets">
            {config.tickets && <OneTicket {...config.tickets} />}
          </div>
        </div>

        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="container" data-event-label="Accommodations" id="accommodations">
          <AccommodationCarousel 
            accommodations={
              Array.isArray(config.accommodations) 
                ? config.accommodations 
                : (config.accommodations && typeof config.accommodations === 'object' && 'accommodations' in config.accommodations)
                  ? (config.accommodations as { accommodations: Accommodation[] }).accommodations
                  : undefined
            } 
          />
        </div>

        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="container" data-event-label="Lineup" id="lineup">
          <ArtistCarousel {...config.artistSlider} />
        </div>

        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div id="map" data-event-label="Map">
          {config.map && <MapComponent {...config.map} />}
        </div>


        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="transport-hospitalityweekender">
          <div className="hero-hospitalityweekender-cloud-light-pink"> </div>
          <div className="container" data-event-label="Transport" id="transport">
            <TransportCarousel {...config.transport} />
          </div>
          <div className="spacer-xxl" />
          <div className="container" data-event-label="Info Blocks" id="info-blocks">
            {config.infoBlocks && <InfoBlock infoBlocks={config.infoBlocks} />}
          </div>
          <div className="spacer-xxl" />
        </div>


        <div className="tiktok-hospitalityweekender">

          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
          {config.tiktok && (
            <div className="container" data-event-label="TikTok" id="tiktok">
              <TikTokCarousel
                headline={config.tiktok.headline}
                videos={config.tiktok.videos}
              />
            </div>
          )}
          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
        </div>


        <div className="spacer-xxl" />

        <footer className="footer">
          <div className="footer-hospitalityweekender"> 
            <div className="hero-hospitalityweekender-cloud-pink"> </div>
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
                  id="faqs"
                >
                  <div className="spacer-xxl"></div>
                  <h3 className="footer-title">FAQS</h3>
                  <div className="spacer-xl"></div>
                  <Accordion faqs={config.faqs} />
                </div>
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

          <div className="end-footer-hospitalityweekender" />
      
          <FloatingCTA 
            ctaLabel={config.hero?.ctaLabel}
            ctaLabelSecondary={config.hero?.ctaLabelSecondary}
            ctaLink={config.hero?.ctaLink}
            ctaLinkSecondary={config.hero?.ctaLinkSecondary}
            showSecondaryButton={true}
          />

        </footer>
      </Layout>
    </div>
  );
} 