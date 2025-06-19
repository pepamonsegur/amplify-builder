import { Layout } from '../../../components/Layout';
import { Hero } from '../../../components/Hero';
import ArtistCarousel from '../../../components/ArtistCarrousel';
import TicketCarousel from '../../../components/TicketCarousel';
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
        {config.artistCarousel && (
          <ArtistCarousel {...config.artistCarousel} />
        )}
        {config.tickets && (
          <TicketCarousel {...config.tickets} />
        )}
        <MapComponent />
        <Footer />
      </div>
    </Layout>
  );
}
