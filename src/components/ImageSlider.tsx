import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import styles from './ImageSlider.module.css';

import { Navigation, Pagination } from 'swiper/modules';

type Image = {
  name: string;
  image: string;
};

type ImageSliderProps = {
  title?: string;
  subtitle?: string;
  items: Image[];
};

export function ImageSlider({ title, subtitle, items }: ImageSliderProps) {
  return (
    <section className={styles.sliderSection}>
      {title && <h2 className={styles.title}>{title}</h2>}
      {subtitle && <p className={styles.subtitle}>{subtitle}</p>}

      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={16}
        slidesPerView={1.2}
        navigation
        pagination={{ clickable: true }}
        breakpoints={{
          640: { slidesPerView: 2.2 },
          768: { slidesPerView: 3.2 },
          1024: { slidesPerView: 4 },
        }}
        className={styles.slider}
      >
        {items.map((item, index) => (
          <SwiperSlide key={index} className={styles.card}>
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
