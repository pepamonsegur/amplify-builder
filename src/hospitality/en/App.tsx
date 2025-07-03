import './hospitality.css';
import '../../styles/global.css';
import '../../components/Footer.css';

import { useState, useEffect } from 'react';

import { Layout } from '../../components/Layout';
import { Hero } from '../../components/Hero';
import { OneTicket } from '../../components/OneTicket';
import TikTokCarousel from '../../components/TikTokCarrousel';
import TransportCarousel from '../../components/TransportCarrousel';
import HighlightStairs from '../../components/HighlightStairs';
import Accordion from '../../components/Accordion';
import Countdown from '../../components/Countdown';
import { MapComponent } from '../../components/Map';
import { SocialLinks } from '../../components/Social';
import { LegalLinks } from '../../components/Legal';
import AccommodationCarousel from '../../components/AccommodationsCarrousel';

import { fetchAirtableConfig } from '../../../utils/fetchAirtableConfig';

export default function Hospitality() {
const [config, setConfig] = useState(null);


useEffect(() => {
  const [, festival, lang = 'en'] = location.pathname.split('/');
  fetchAirtableConfig(festival, lang).then(setConfig);
}, []);

  return (
    <div className="festival-theme-template hospitality" data-festival="hospitality">
    <Layout>
      {config && (
        <>
          <Hero {...config.hero} />
  
          <div
            className="container"
            data-event-category="Awareness"
            data-event-action="View"
            data-event-label="Highlights"
          >

          <div className="spacer-xxl" />

          <HighlightStairs
              title={config.highlightsTitle}
              highlights={config.highlights}
            />
          </div>
  
          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
          <div className="spacer-xxl" />

  
          <div
            className="container"
            data-event-category="Awareness"
            data-event-action="View"
            data-event-label="Tickets"
          >
            <OneTicket {...config.tickets} />
          </div>
  
          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
  
          <div
            data-event-category="Awareness"
            data-event-action="View"
            data-event-label="Map"
          >
            {config.map && <MapComponent {...config.map} />}
          </div>

          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
          <div className="spacer-xxl" />

          <div
            className="container"
            data-event-category="Awareness"
            data-event-action="View"
            data-event-label="Accommodations"
          >
            <AccommodationCarousel
               title={config.accommodations?.title}
               accommodations={config.accommodations?.cards}
               />
          </div>
  
          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
          <div className="spacer-xxl" />

          <div
            className="container"
            data-event-category="Awareness"
            data-event-action="View"
            data-event-label="Transport"
          >
            <TransportCarousel {...config.transport} />
          </div>

          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
          <div className="spacer-xxl" />
  
          {config.tiktok && (
            <div
              className="container"
              data-event-category="Awareness"
              data-event-action="View"
              data-event-label="TikTok"
            >
              <TikTokCarousel {...config.tiktok} />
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
                  <div className="spacer-xxl"></div>
                  <h3 className="footer-title">DON’T MISS OUT</h3>
                  <div className="spacer-xl"></div>
                  <Countdown
                    target={config.countdown?.target}
                    labels={config.countdown?.labels}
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
                <SocialLinks {...config.social} />
                <LegalLinks {...config.legal} />
              </div>
            </div>

            <div className="spacer-xxl" />
          </footer>
        </>
      )}
    </Layout>
  </div>
  );
}