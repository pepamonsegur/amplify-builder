import "./boomtown.css";
import "@/styles/global.css";
import "@/components/Footer.css";
import { useEffect } from "react";
import { Layout } from "@/components/Layout";
// import { OneTicket } from "@/components/OneTicket";
import TikTokCarousel from "@/components/TikTokCarrousel";
import Accordion from "@/components/Accordion";
import Countdown from "@/components/Countdown";
// import { MapComponent } from "@/components/Map";
import { SocialLinks } from "@/components/Social";
import { LegalLinks } from "@/components/Legal";
import { FloatingPill } from "@/components/FloatingPill";
import FloatingCTA from "@/components/FloatingCTA";
// import { InfoBlock } from "@/components/InfoBlock";

import configJson from "@/configs/boomtown-en.json";
import type { FestivalConfig } from "@/types";
import { ShareVideo } from "@/components/ShareVideo";
import TicketCarousel from "@/components/TicketCarousel";
import { adjustImagePathsInConfig } from "@/utils/imagePaths";

const config = adjustImagePathsInConfig(configJson) as unknown as FestivalConfig;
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
      <Layout config={config} ogVideo={{ playbackId: 'JPlVdzRRHGvUHTNQd9kH8we59ZSQ5s1gaDAVpP25ejU' }}>

      <div className="burst-container">
        <div className="burst-svg burst-top-left"></div>
        <div className="burst-svg burst-top-right"></div>
        <div className="burst-svg burst-bottom-right"></div>
        <div className="top-zigzag"></div>  
        <ShareVideo
            playbackId="JPlVdzRRHGvUHTNQd9kH8we59ZSQ5s1gaDAVpP25ejU"
            day="Visitor 2.821/60.000"
            title="This is what it felt like… Ready to return?"
            subtitle="Your one-of-a-kind recap of Boomtown 2025 is here! You didn’t just attend Boomtown—you helped create it.
                  We’ve crafted a cinematic snapshot of your journey"
            share={{
              url: "https://stream.mux.com/JPlVdzRRHGvUHTNQd9kH8we59ZSQ5s1gaDAVpP25ejU",
              default: {
                text: "Boomtown 2025. This wasn’t just a festival — it was a story I got to live. This is what it felt like. 🎥",
                hashtags: [
                  "Boomtown2025",
                  "Unbox2025",
                  "ThisWasMyMoment",
                  "NotJustAMusicFestival"
                ]
              },
              short: {
                text: "This is what Boomtown 2025 felt like. Watch it:",
                hashtags: ["Boomtown2025", "Unbox2025"]
              }
            }}
          />
        </div>
        <div className="bottom-zigzag"></div>  
        <div className="color-foreground">
          <div className="burst-svg burst-top-left"></div>
          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
          <div className="container" data-event-label="Tickets" id="tickets">
            <FloatingPill
                festivalDates={config.hero?.festivalDates}
                festivalLocation={config.hero?.festivalLocation}
                favicon={config.favicon}
                position="static"
              />
              <div className="spacer-xxl" />
            {config.tickets && <TicketCarousel {...config.tickets} buttonVariant="secondary" showInfoButton={false} />}
          </div>
          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
        </div>


        <div className="color-background">  
          <div className="top-zigzag"></div>
          <div className="burst-svg burst-top-right"></div>
          <div className="burst-svg burst-top-left"></div>
          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
          {config.tiktok && (
            <div className="container" data-event-label="TikTok" id="tiktok">
              <TikTokCarousel
                headline={config.tiktok.headline}
                subtitle={config.tiktok.subtitle}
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
                  id="faqs"
                >
                  <div className="spacer-xxl"></div>
                  <h3 className="footer-title">FAQS</h3>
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
                  socialLinks={(config.social?.links ?? config.social?.socialLinks) ?? []}
                  label={config.social?.label}
                />
                {config.legal && <LegalLinks legalLinks={config.legal} />}
              </div>
            </div>

            <FloatingCTA 
              ctaLabel={config.hero?.ctaLabel}
              ctaLabelSecondary={config.hero?.ctaLabelSecondary}
              ctaLink={config.hero?.ctaLink}
              ctaLinkSecondary={config.hero?.ctaLinkSecondary}
              showSecondaryButton={true}
            />

            <div className="spacer-xxl" />
            <div className="spacer-xxl" />
            <div className="spacer-xxl" />
          </footer>
          <div className="footer-zigzag-container">
            <div className="bottom-zigzag-footer"></div> 
          </div>
        </div> 
      </Layout>
    </div>
  );
}
