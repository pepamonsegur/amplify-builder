import { Layout } from '../../../components/Layout';
import { Hero } from '../../../components/Hero';
import ArtistCarousel from '../../../components/ArtistCarrousel';
import TicketCarousel from '../../../components/TicketCarousel';
import Accordion from '../../../components/Accordion';
import Countdown from '../../../components/Countdown';
import { MapComponent } from '../../../components/Map';
import Footer from '../../../components/Footer';
import config from './config.json';

export default function TrnsmtEs() {
  return (
    <Layout>
      <div style={{
        fontFamily: config.fonts?.primary || 'sans-serif',
        backgroundColor: config.colors?.background || '#fff'
      }}>
        <Hero {...config.hero} />

        <ArtistCarousel
          headline={config.artistCarousel?.headline}
          title={config.artistCarousel?.title}
          subtitle={config.artistCarousel?.subtitle}
          items={config.artistCarousel?.items}
        />

        <TicketCarousel
          title={config.tickets?.title}
          tickets={config.tickets?.tickets}
        />

        <MapComponent
          title={config.map?.title}
          description={config.map?.description}
          locationName={config.map?.locationName}
          coordinates={config.map?.coordinates as [number, number]}
          zoom={config.map?.zoom}
          tileLayer={config.map?.tileLayer}
        />

        <div className="container padding-section-medium padding-global">
          <div className="footer">
            <div className="footer-left">
              <h3 className="h3 text-color-action">NO TE LO PIERDAS</h3>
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
          socialLinks={config.footer?.socialLinks as import('../../../types').SocialLink[]}
          legalLinks={config.footer?.legalLinks}
          label={config.footer?.label}
        />
      </div>
    </Layout>
  );
}
