import SliderWrapper from './SliderWrapper';
import './ArtistCarrousel.css';

type Artist = {
  name: string;
  genre: string;
  image: string;
};

type ArtistCarouselProps = {
  headline?: string;
  title?: string;
  subtitle?: string;
  items?: Artist[];
};

// Default fallback artists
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
  title = 'Featured Artists',
  subtitle = 'Lineup Highlights',
  headline = 'Watch your favorite artists and make the most of the moment.',
  items,
}: ArtistCarouselProps) {
  const artistsToRender = Array.isArray(items) && items.length > 0 ? items : defaultArtists;

  return (
    <div className="container padding-section-medium padding-global">
      <div className="spacer-xxl"></div>
      {headline && (
        <>
          <h2 className="h2 text-color-action-content uppercase">{headline}</h2>
        </>
      )}
      <div className="spacer-xxl"></div>
      {title && <h2 className="h5 text-color-action-content font-balance">{title}</h2>}
      <div className="spacer-sm"></div>
      {subtitle && <p className="subtitle">{subtitle}</p>}
      <div className="spacer-xxl"></div>

      <SliderWrapper
        items={artistsToRender}
        breakpoints={{
          640: { slidesPerView: 2.2 },
          768: { slidesPerView: 3.2 },
          1024: { slidesPerView: 4 },
        }}
        renderItem={(artist, index) => (
          <div key={index} className="card">
            <img src={artist.image} alt={artist.name} />
            <div className="spacer-md"></div>
            <p className="font-semibold">{artist.name}</p>
            <p>{artist.genre}</p>
          </div>
        )}
      />
    </div>
  );
}
