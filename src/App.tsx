import { Hero } from './components/Hero';
import { Layout } from './components/Layout';
import { ImageSlider } from './components/ImageSlider';

const artists = [
  { name: 'Snow Patrol', image: 'https://placehold.co/600x400' },
  { name: 'Myles Smith', image: 'https://placehold.co/600x400' },
  { name: 'Tom Walker', image: 'https://placehold.co/600x400' },
  { name: 'Shed Seven', image: 'https://placehold.co/600x400' },
  { name: 'Shed Seven', image: 'https://placehold.co/600x400' },
  { name: 'Shed Seven', image: 'https://placehold.co/600x400' },
];


function App() {
  return (
    <Layout>
        <Hero
          videoSrc="https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/video.mp4"
          title="MAKE YOUR SUNDAY MEMORABLE AT TRNSMT"
          price="TICKETS ON SALE FROM 69,99€*"
          deadline="Until 27/05 or end of stock"
          ctaLabel="GET TICKETS"
        />
        <section className="image-slider">
          <h2>WATCH YOUR FAVORITE ARTISTS AND MAKE THE MOST OF THE MOMENT.</h2>
          <p >Sunday, 13 July</p>
          <ImageSlider
            title="Festival Highlights"
            subtitle="Sunday, July 13"
            items={artists} />
        </section>
    </Layout>
  );
}

export default App;
