import { useState } from 'react';
import { createPortal } from 'react-dom';
import SliderWrapper from './SliderWrapper';
import { Button } from '@/design-system';
import { LineupModal } from './LineupModal';
import './Carrousel.css';

type Artist = {
  name: string;
  genre: string;
  image: string;
};

export type ArtistSlider = {
  headline?: string;
  subtitle?: string;
  artists?: Artist[];
};

type ArtistCarouselProps = ArtistSlider;

const defaultArtists: Artist[] = [
  {
    name: 'Default Artist 1',
    genre: 'Genre A',
    image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/1.jpg',
  },
  {
    name: 'Default Artist 2',
    genre: 'Genre C',
    image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/1.jpg',
  },
  {
    name: 'Default Artist 3',
    genre: 'Genre C',
    image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/1.jpg',
  },
  {
    name: 'Default Artist 4',
    genre: 'Genre D',
    image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/1.jpg',
  },
  {
    name: 'Default Artist 5',
    genre: 'Genre E',
    image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/1.jpg',
  },
  {
    name: 'Default Artist 6',
    genre: 'Genre F',
    image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/1.jpg',
  },
];

export default function ArtistCarousel({
  subtitle = 'Lineup Highlights',
  artists,
}: Omit<ArtistCarouselProps, 'headline'>) {
  const artistsToRender = Array.isArray(artists) && artists.length > 0 ? artists : defaultArtists;
  const [isLineupModalOpen, setIsLineupModalOpen] = useState(false);

  // Get current festival name
  const getCurrentFestival = () => {
    const appLayout = document.querySelector('#app-layout') as HTMLElement;
    return appLayout?.getAttribute('data-festival') || '';
  };

  // Check if lineup data exists (artists array has items)
  const hasLineupData = () => {
    return Array.isArray(artists) && artists.length > 0;
  };

  const handleLineupClick = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsLineupModalOpen(true);
  };

  return (
    <>
    <div className="artist-carousel">
{/*       {headline && (
        <h2 className="ArtistCarrousel-textBoxTitle">
          {headline}
        </h2>
      )} */}

      <div className="spacer-xxl"></div>

      {subtitle && (
        <p className="ArtistCarrousel-textBoxTitle">
          {subtitle}
        </p>
      )}

      <div className="spacer-md"></div>

      <SliderWrapper
        items={artistsToRender}
        slidesPerView={1}
        breakpoints={{
          0: { slidesPerView: 1 },        // mobile muy pequeño (< 400px)
          400: { slidesPerView: 1.1 },    // mobile pequeño (400-480px)
          480: { slidesPerView: 1.5 },    // mobile grande (480-640px)
          640: { slidesPerView: 2 },      // tablet vertical (640-768px)
          768: { slidesPerView: 3 },      // tablet horizontal (768-1024px)
          1024: { slidesPerView: 3 },     // desktop chico (1024-1280px)
        }}
        renderItem={(artist: Artist, index: number) => (
          <div
            key={index}
            className="artist-card"
            data-event-category="Awareness"
            data-event-action="View"
            data-event-label={`Artist ${artist.name}`}
          >
            <img loading="lazy" src={artist.image} alt={artist.name} />
            <div className="spacer-md"></div>
            <p className="ArtistCarrousel-artistName">{artist.name}</p>
            <p>{artist.genre}</p>
          </div>
        )}
      />

      {hasLineupData() && (
        <div className="spacer-lg"></div>
      )}
      
      {hasLineupData() && (
        <div className="artist-carousel-button-container">
          <Button
            variant="secondary"
            onClick={handleLineupClick}
            data-event-category="Awareness"
            data-event-action="Click"
            data-event-label="Full Lineup"
            aria-label="View full lineup"
          >
            Full Line Up
          </Button>
        </div>
      )}
    </div>
    
    {isLineupModalOpen && createPortal(
      <LineupModal 
        isOpen={isLineupModalOpen} 
        onClose={() => setIsLineupModalOpen(false)}
        festival={getCurrentFestival()}
      />,
      document.body
    )}
    </>
  );
}