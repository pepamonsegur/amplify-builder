import { Hero } from './components/Hero';
import { Layout } from './components/Layout';
import ArtistCarousel from './components/ArtistCarrousel';
import TicketCarousel from './components/TicketCarousel';
import { MapComponent } from './components/Map';
import Footer from './components/Footer';



function App() {
  return (
    <Layout>
      <Hero
        // videoSrc="https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/video.mp4"
        image="https://cdn.prod.website-files.com/680a1cd946e41929c39e8cec/685014d6014727ae74e7d197_trnsmt-header.webp"
        title="MAKE YOUR SUNDAY MEMORABLE AT TRNSMT"
        price="TICKETS ON SALE FROM 69,99€*"
        deadline="Until 27/05 or end of stock"
        ctaLabel="GET TICKETS"
      />
      <ArtistCarousel
          title="Festival Highlights"
          subtitle="Sunday, July 13"
        />

      <TicketCarousel/>
      <MapComponent />
      <Footer />
    </Layout>
  );
}

export default App;
