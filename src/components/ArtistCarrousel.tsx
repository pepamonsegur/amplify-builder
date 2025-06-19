import SliderWrapper from './SliderWrapper';

type Artist = {
  name: string;
  genre: string;
  image: string;
};

type ArtistCarouselProps = {
  title?: string;
  subtitle?: string;
};

const artists: Artist[] = [
  {
    name: 'Snow Patrol',
    genre: 'Rock',
    image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/9.jpg',
  },
  {
    name: 'Myles Smith',
    genre: 'Rock',
    image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/9.jpg',
  },
  {
    name: 'Tom Walker',
    genre: 'Rock',
    image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/9.jpg',
  },
  {
    name: 'Shed Seven',
    genre: 'Rock',
    image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/9.jpg',
  },
  {
    name: 'Shed Seven',
    genre: 'Rock',
    image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/9.jpg',
  },
  {
    name: 'Shed Seven',
    genre: 'Rock',
    image: 'https://trnsmt-dev.ams3.cdn.digitaloceanspaces.com/Artist%20Header%20Images/9.jpg',
  },
];

export default function ArtistCarousel({ title, subtitle }: ArtistCarouselProps) {
  return (
    <div className="container padding-section-medium padding-global">
      <div className="spacer-xxl"></div>
      <h2 className="h2 text-color-action-content uppercase">
        Watch your favorite artists and make the most of the moment.
      </h2>
      <div className="spacer-xxl"></div>
      {title && <h2 className="h5 text-color-action-content font-balance">{title}</h2>}
      <div className="spacer-sm"></div>
      {subtitle && <p className="subtitle">{subtitle}</p>}
      <div className="spacer-xxl"></div>

      <SliderWrapper
        items={artists}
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
