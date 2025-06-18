import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules'; // ✅ esta línea es suficiente
import { Icon } from '../design-system/Icons';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import styles from './ImageSlider.module.css';

type Image = {
  name: string;
  image: string;
};

type ImageSliderProps = {
  title?: string;
  subtitle?: string;
  items: Image[];
};


// titulo y subtitulo, no se usan en esta version
// {title && <h2 className={styles.title}>{title}</h2>}
// {subtitle && <p className={styles.subtitle}>{subtitle}</p>}

export function ImageSlider({ title, subtitle, items }: ImageSliderProps) {
  return (

      <div className="container padding-section-medium padding-global">

        <h2 className="h5 text-color-action-content font-balance">
          WATCH YOUR FAVORITE ARTISTS AND MAKE THE MOST OF THE MOMENT.
        </h2>

        <div className="spacer-xxl"></div>

        <section className={styles.sliderSection}>

          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            loop
            centeredSlides={false}
            spaceBetween={16}
            slidesPerView={1.2}
            navigation={{
              nextEl: '.swiper-button-next',
              prevEl: '.swiper-button-prev',
            }}
            pagination={{ clickable: true, el: '.custom-pagination' }}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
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

          <div className={styles.navWrapper}>
            <div className={styles.navWrapperPagination}>
              <div className="custom-pagination" />
            </div>
            <div className={styles.navWrapperButtons}>
              <button className={`${styles.navButton} swiper-button-prev`}>
                <Icon name="ChevronLeft" />
              </button>
              <button className={`${styles.navButton} swiper-button-next`}>
                <Icon name="ChevronRight"/>
              </button>
            </div>
          </div>
        </section>
      </div>
  );
}
