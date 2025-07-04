import { useRef, useState, useLayoutEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Icon } from '../design-system/Icons';

import 'swiper/css';
import 'swiper/css/pagination';
import './SliderWrapper.css';

type SliderWrapperProps = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  items: any[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  renderItem: (item: any, index: number) => React.ReactNode;
  autoplay?: boolean;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  breakpoints?: any;
  slidesPerView?: number;
};


export default function SliderWrapper({
  items,
  renderItem,
  autoplay = false,
  breakpoints = {},
  slidesPerView = 1.2,
}: SliderWrapperProps) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const paginationRef = useRef<HTMLDivElement>(null);
  const [isReady, setIsReady] = useState(false);

  useLayoutEffect(() => {
    setIsReady(true); // 🔧 Esperamos a que los refs estén montados
  }, []);

  return (
    <div className="sliderSection">
      {isReady && (
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={slidesPerView}
          spaceBetween={16}
          // loop={Array.isArray(items) && items.length > 3}
          breakpoints={breakpoints}
          navigation={{
            prevEl: prevRef.current!,
            nextEl: nextRef.current!,
          }}
          pagination={{
            clickable: true,
            el: paginationRef.current!,
          }}
          autoplay={
            autoplay
              ? {
                  delay: 2500,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
              : undefined
          }
          onBeforeInit={(swiper) => {
            if (swiper.params.navigation && typeof swiper.params.navigation !== 'boolean') {
              swiper.params.navigation.prevEl = prevRef.current!;
              swiper.params.navigation.nextEl = nextRef.current!;
            }
            if (swiper.params.pagination && typeof swiper.params.pagination !== 'boolean') {
              swiper.params.pagination.el = paginationRef.current!;
            }
          }}
        >
          {items.map((item, i) => (
            <SwiperSlide key={i}>{renderItem(item, i)}</SwiperSlide>
          ))}
        </Swiper>
      )}

        <div className="navWrapper">
          <div className="navWrapperPagination">
            <div ref={paginationRef} className="custom-pagination" />
          </div>
          <div className="navWrapperButtons">
            <button
              ref={prevRef}
              className="navButton swiper-button-prev"
              data-event-category="Engagement"
              data-event-action="Click"
              data-event-label="Slider Previous"
            >
              <Icon name="ChevronLeft" />
            </button>
            <button
              ref={nextRef}
              className="navButton swiper-button-next"
              data-event-category="Engagement"
              data-event-action="Click"
              data-event-label="Slider Next"
            >
              <Icon name="ChevronRight" />
            </button>
          </div>
        </div>
    </div>
  );
}
