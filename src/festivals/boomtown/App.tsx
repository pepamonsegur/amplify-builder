import Accordion from "@/components/Accordion";
import Countdown from "@/components/Countdown";
import FloatingCTA from "@/components/FloatingCTA";
import { FloatingPill } from "@/components/FloatingPill";
import "@/components/Footer.css";
import { Layout } from "@/components/Layout";
import { LegalLinks } from "@/components/Legal";
import { ShareVideo } from "@/components/ShareVideo";
import { SocialLinks } from "@/components/Social";
import TicketCarousel from "@/components/TicketCarousel";
import TikTokCarousel from "@/components/TikTokCarrousel";
import configJson from "@/configs/boomtown-en.json";
import "@/styles/global.css";
import type { FestivalConfig } from "@/types";
import { adjustImagePathsInConfig } from "@/utils/imagePaths";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import "./boomtown.css";

interface PlaybackInfo {
  user_name: string;
  mux_playback_id: string;
}

const config = adjustImagePathsInConfig(
  configJson
) as unknown as FestivalConfig;
const festival = "boomtown";

// TODO: replace this with the actual generic video playback ID
const defaultPlaybackId = "JPlVdzRRHGvUHTNQd9kH8we59ZSQ5s1gaDAVpP25ejU";

export default function Boomtown() {
  const [searchParams] = useSearchParams();
  const userHash = searchParams.get("hash");
  const [playbackInfo, setPlaybackInfo] = useState<PlaybackInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!userHash) return;
    const fetchPlaybackInfo = async () => {
      setIsLoading(true);
      await new Promise((resolve) => setTimeout(resolve, 2000));
      try {
        const response = await fetch(
          `https://api-${
            process.env.NODE_ENV === "development" ? "dev" : "prod"
          }.bang.amplify.one/bang/playback`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              user_hash: userHash,
            }),
          }
        );
        if (response.ok) {
          const data = await response.json();
          setPlaybackInfo(data);
        } else {
          setPlaybackInfo(null);
        }
      } catch (err) {
        console.error("Error fetching playback info:", err);
        setPlaybackInfo(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchPlaybackInfo();
  }, [userHash]);

  if (isLoading) {
    return (
      <div
        className={`festival-theme-template ${festival}`}
        data-festival={festival}
        id="app-layout"
      >
        <Layout config={config}>
          <div className="container">
            <div className="spacer-xxl" />
            <div className="spacer-xxl" />
            <div style={{ textAlign: "center", padding: "2rem" }}>
              <h2>Loading your personalized experience...</h2>
              <p>Please wait while we prepare your content.</p>
            </div>
            <div className="spacer-xxl" />
            <div className="spacer-xxl" />
          </div>
        </Layout>
      </div>
    );
  }

  return (
    <div
      className={`festival-theme-template ${festival}`}
      data-festival={festival}
      id="app-layout"
    >
      <Layout config={config}>
        <div className="burst-container">
          <div className="burst-svg burst-top-left"></div>
          <div className="burst-svg burst-top-right"></div>
          <div className="burst-svg burst-bottom-right"></div>
          <div className="top-zigzag"></div>
          <ShareVideo
            playbackId={playbackInfo?.mux_playback_id ?? defaultPlaybackId}
            day={`Thank you${
              playbackInfo?.user_name ? `, ${playbackInfo.user_name}!` : "!"
            }`}
            title="Boomtown: The Festival Experience Reimagined"
            subtitle="A massive thank-you for turning Boomtown into pure magic.
Here's how this unforgettable journey unfolded - one moment at a time."
            share={{
              url: playbackInfo
                ? `https://stream.mux.com/${playbackInfo.mux_playback_id}`
                : `https://stream.mux.com/${defaultPlaybackId}`,
              default: {
                text: "This is what Boomtown Chapter Four felt like. Watch my weekend unboxed:",
                hashtags: ["BoomtownUnboxed", "Boomtown", "BangGoesNormal"],
              },
              short: {
                text: "This is what Boomtown Chapter Four felt like. Watch my weekend unboxed",
                hashtags: ["BoomtownUnboxed", "Boomtown", "BangGoesNormal"],
              },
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
            {config.tickets && (
              <TicketCarousel
                {...config.tickets}
                buttonVariant="secondary"
                showInfoButton={false}
              />
            )}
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
                  socialLinks={
                    config.social?.links ?? config.social?.socialLinks ?? []
                  }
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
              showSecondaryButton={
                !!(
                  config.hero?.ctaLabelSecondary &&
                  config.hero?.ctaLabelSecondary.trim()
                )
              }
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
