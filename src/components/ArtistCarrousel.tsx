import SliderWrapper from './SliderWrapper';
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
  headline = 'Watch your favorite artists and make the most of the moment',
  subtitle = 'Lineup Highlights',
  artists,
}: ArtistCarouselProps) {
  const artistsToRender = Array.isArray(artists) && artists.length > 0 ? artists : defaultArtists;

  return (
    <div className="artist-carousel">
      {headline && (
        <h2 className="ArtistCarrousel-textBoxTitle">
          {headline}
        </h2>
      )}

      <div className="spacer-xxl"></div>

      {subtitle && (
        <p className="ArtistCarrousel-textBoxSubtitle">
          {subtitle}
        </p>
      )}

      <div className="spacer-md"></div>

      <SliderWrapper
        items={artistsToRender}
        slidesPerView={1.2}
        breakpoints={{
          640: { slidesPerView: 2.2 },
          768: { slidesPerView: 3.2 },
          1024: { slidesPerView: 3.3 },
        }}
        renderItem={(artist: Artist, index: number) => (
          <div
            key={index}
            className="card"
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
    </div>
  );
}