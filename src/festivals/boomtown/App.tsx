import "./boomtown.css";
import "@/styles/global.css";
import "@/components/Footer.css";
import { useEffect } from "react";
import { Layout } from "@/components/Layout";
import { OneTicket } from "@/components/OneTicket";
// import TikTokCarousel from "@/components/TikTokCarrousel";
// import Accordion from "@/components/Accordion";
// import Countdown from "@/components/Countdown";
// import { MapComponent } from "@/components/Map";
import { SocialLinks } from "@/components/Social";
import { LegalLinks } from "@/components/Legal";
// import { InfoBlock } from "@/components/InfoBlock";
import FloatingCTA from "@/components/FloatingCTA";
import configJson from "@/configs/boomtown-en.json";
import type { FestivalConfig } from "@/types";
import { ShareVideo } from "@/components/ShareVideo";

const config = configJson as unknown as FestivalConfig;
const festival = "boomtown";

export default function Boomtown() {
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
      <Layout config={config} ogVideo={{ playbackId: 'TkHkvWLD0099Ut1EWje02JJ3w3cePHNhfS8Kt9qeyMc00o' }}>
      <ShareVideo
            playbackId="TkHkvWLD0099Ut1EWje02JJ3w3cePHNhfS8Kt9qeyMc00o"
            title="[Name] This is what it felt like… Ready to return?"
            message="My personal Boomtown recap"
            hashtags={['Unboxed', 'Boomtown2025']}
          />

        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="container" data-event-label="Tickets" id="tickets">
          {config.tickets && <OneTicket {...config.tickets} />}
        </div>


        {/* <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div id="map" data-event-label="Map">
          {config.map && <MapComponent {...config.map} />}
        </div> */}

        {/* <div className="spacer-xxl" />
        <div className="container" data-event-label="Info Blocks" id="info-blocks">
          {config.infoBlocks && <InfoBlock infoBlocks={config.infoBlocks} />}
        </div> */}


        {/* <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        <div className="spacer-xxl" />
        {config.tiktok && (
          <div className="container" data-event-label="TikTok" id="tiktok">
            <TikTokCarousel
              headline={config.tiktok.headline}
              videos={config.tiktok.videos}
            />
          </div>
        )} */}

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
            {/* <div className="footer-grid">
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
                <h3 className="footer-title">FAQS</h3>
                <div className="spacer-xl"></div>
                <Accordion faqs={config.faqs} />
              </div>
            </div> */}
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

          <FloatingCTA />

          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
        </footer>
      </Layout>
    </div>
  );
}
