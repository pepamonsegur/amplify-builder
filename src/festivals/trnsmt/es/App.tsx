import { Layout } from '../../../components/Layout';
import { Hero } from '../../../components/Hero';
import ArtistCarousel from '../../../components/ArtistCarrousel';
import TicketCarousel from '../../../components/TicketCarousel';
import TikTokCarousel from '../../../components/TikTokCarrousel';
import Accordion from '../../../components/Accordion';
import Countdown from '../../../components/Countdown';
import { MapComponent } from '../../../components/Map';
import Footer from '../../../components/Footer';
import config from './config.json';

export default function TrnsmtEn() {
  return (
    <Layout>
      <div style={{
        fontFamily: config.fonts?.primary || 'sans-serif',
        backgroundColor: config.colors?.background || '#fff'
      }}>
        <Hero {...config.hero} />

        <ArtistCarousel
          headline={config.artistCarousel.headline}
          title={config.artistCarousel.title}
          subtitle={config.artistCarousel.subtitle}
          items={config.artistCarousel.items}
        />


        <TicketCarousel
          title={config.tickets?.title}
          tickets={config.tickets?.tickets}
        />

        <MapComponent
          title={config.map?.title}
          description={config.map?.description}
          locationName={config.map?.locationName}
          coordinates={config.map?.coordinates}
          zoom={config.map?.zoom}
          tileLayer={config.map?.tileLayer}
        />

        {config.tiktok && (
          <TikTokCarousel
            headline={config.tiktok.headline}
            title={config.tiktok.title}
            subtitle={config.tiktok.subtitle}
            videos={config.tiktok.videos}
          />
        )}

        <div className="container padding-section-medium padding-global">
          <div className="footer">
            <div className="footer-left">
              <h3 className="h3 text-color-action">DON’T MISS OUT</h3>
              <Countdown
                target={config.countdown?.target}
                labels={config.countdown?.labels}
              />
            </div>

            <div className="footer-faqs">
              <h3 className="h3">FAQ</h3>
              <div className="spacer-xl"></div>
              <Accordion faqs={config.faqs} />
            </div>
          </div>
        </div>
        <Footer
          socialLinks={config.footer?.socialLinks}
          legalLinks={config.footer?.legalLinks}
          label={config.footer?.label}
        />
      </div>
    </Layout>
  );
}
