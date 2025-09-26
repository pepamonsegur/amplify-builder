import { useRef, useState, useLayoutEffect, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Icon } from '../design-system/Icons';
import SwiperCore from 'swiper';
import type { SwiperOptions } from 'swiper/types';

import 'swiper/css';
import 'swiper/css/pagination';
import './SliderWrapper.css';

type SliderWrapperProps<T> = {
  items: T[];
  renderItem: (item: T, index: number) => React.ReactNode;
  autoplay?: boolean;
  breakpoints?: SwiperOptions['breakpoints'];
  slidesPerView?: number;
  swiperRef?: React.MutableRefObject<SwiperCore | null>;
  includeMobileSpacer?: boolean;
};

export default function SliderWrapper<T>({
  items,
  renderItem,
  autoplay = false,
  breakpoints = {},
  slidesPerView = 1.2,
  swiperRef,
  includeMobileSpacer = false,
}: SliderWrapperProps<T>) {
  const prevRef = useRef<HTMLButtonElement>(null);
  const nextRef = useRef<HTMLButtonElement>(null);
  const paginationRef = useRef<HTMLDivElement>(null);
  const internalSwiperRef = useRef<SwiperCore | null>(null);
  const [isReady, setIsReady] = useState(false);

  useLayoutEffect(() => {
    setIsReady(true);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const swiperInstance = swiperRef?.current || internalSwiperRef.current;
      swiperInstance?.update();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [swiperRef]);

  return (
    <div className="sliderSection">
      {isReady && (
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          slidesPerView={slidesPerView}
          spaceBetween={16}
          breakpoints={breakpoints}
          watchSlidesProgress={true}
          watchOverflow={true}
          observer={true}
          observeParents={true}
          centerInsufficientSlides={true}
          allowTouchMove={true}
          touchStartPreventDefault={false}
          touchMoveStopPropagation={false}
          onSwiper={(swiper) => {
            if (swiperRef) {
              swiperRef.current = swiper;
            } else {
              internalSwiperRef.current = swiper;
            }
          }}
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

        {includeMobileSpacer && items.length > 1 && (
          <SwiperSlide
            className="ghost-slide"
            aria-hidden="true"
            data-swiper-slide-index="-1"
          />
        )}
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
            aria-label="Previous slide"
            data-event-category="Engagement"
            data-event-action="Click"
            data-event-label="Slider Previous"
          >
            <Icon name="ChevronLeft" />
          </button>
          <button
            ref={nextRef}
            className="navButton swiper-button-next"
            aria-label="Next slide"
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
