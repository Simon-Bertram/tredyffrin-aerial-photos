"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import {
  Autoplay,
  EffectCoverflow,
  Navigation,
  Pagination,
} from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "swiper/css";
import "swiper/css/effect-cards";

import { cn } from "@/lib/utils";

export type Carousel001Image = {
  src: string;
  alt: string;
  title?: string;
  year?: string;
};

export type Carousel001BreakpointConfig = {
  slidesPerView?: number;
  slidesPerGroup?: number;
  spaceBetween?: number;
};

export type Carousel001Breakpoints = Record<number, Carousel001BreakpointConfig>;

const navButtonClass =
  "flex size-11 items-center justify-center rounded-none bg-surface-container-low text-on-surface [--swiper-navigation-color:var(--on-surface)] shadow-[0_12px_24px_color-mix(in_srgb,var(--on-surface)_4%,transparent)] transition-colors after:hidden hover:bg-primary hover:text-white hover:[--swiper-navigation-color:white] sm:size-10";

export const buildDefaultCarousel001Breakpoints = (
  spaceBetween: number,
): Carousel001Breakpoints => ({
  480: {
    slidesPerView: 1.25,
    spaceBetween: Math.max(12, Math.round(spaceBetween * 0.4)),
  },
  640: {
    slidesPerView: 1.35,
    spaceBetween: Math.max(14, Math.round(spaceBetween * 0.55)),
  },
  768: {
    slidesPerView: 2.2,
    spaceBetween,
  },
  1024: {
    slidesPerView: 2.55,
    spaceBetween: Math.round(spaceBetween * 1.15),
  },
  1280: {
    slidesPerView: 2.9,
    spaceBetween: Math.round(spaceBetween * 1.35),
  },
  1536: {
    slidesPerView: 3.15,
    spaceBetween: Math.round(spaceBetween * 1.5),
  },
});

export const defaultCarousel001SlidesPerView = 1.15;
export const defaultCarousel001SlidesPerGroup = 1;

const Carousel_001 = ({
  images,
  className,
  showPagination = false,
  showNavigation = false,
  loop = true,
  autoplay = false,
  autoplayDelay,
  spaceBetween = 40,
  slidesPerView = defaultCarousel001SlidesPerView,
  slidesPerGroup = defaultCarousel001SlidesPerGroup,
  breakpoints,
  onSlideClick,
}: {
  images: Carousel001Image[];
  className?: string;
  showPagination?: boolean;
  showNavigation?: boolean;
  loop?: boolean;
  autoplay?: boolean;
  autoplayDelay?: number;
  spaceBetween?: number;
  slidesPerView?: number;
  slidesPerGroup?: number;
  breakpoints?: Carousel001Breakpoints;
  onSlideClick?: (index: number) => void;
}) => {
  const delayMs = autoplayDelay ?? 1500;
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    const swiper = swiperRef.current;
    if (!swiper?.autoplay) return;
    if (autoplay) {
      swiper.autoplay.start();
    } else {
      swiper.autoplay.stop();
    }
  }, [autoplay, delayMs]);

  /** Wider viewports need *higher* slidesPerView so each slide stays narrower; lowering it widens cards and makes coverflow read as heavier overlap. */
  const carouselBreakpoints =
    breakpoints ?? buildDefaultCarousel001Breakpoints(spaceBetween);
  const css = `
  .Carousal_001 {
    padding-bottom: 50px !important;
    overflow: hidden;
  }
  .Carousal_001 .swiper-pagination-bullet {
    background: color-mix(in srgb, var(--on-surface) 35%, transparent);
    opacity: 1;
    margin: 0 !important;
  }
  .Carousal_001 .swiper-pagination-bullet-active {
    background: var(--primary);
  }
  .Carousal_001 .swiper-pagination-bullet {
    box-sizing: content-box;
    padding: 14px;
    background-clip: content-box;
  }
  `;
  return (
    <motion.div
      initial={{ opacity: 0, translateY: 20 }}
      animate={{ opacity: 1, translateY: 0 }}
      transition={{
        duration: 0.3,
        delay: 0.5,
      }}
      className={cn("relative w-full max-w-4xl overflow-hidden", className)}
    >
      <style>{css}</style>

      <Swiper
        spaceBetween={Math.max(10, Math.round(spaceBetween * 0.35))}
        breakpoints={carouselBreakpoints}
        autoplay={{
          delay: delayMs,
          disableOnInteraction: false,
          waitForTransition: true,
        }}
        onSwiper={(swiper: SwiperType) => {
          swiperRef.current = swiper;
        }}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        loop={loop}
        slidesPerView={slidesPerView}
        slidesPerGroup={slidesPerGroup}
        slideToClickedSlide={true}
        coverflowEffect={{
          rotate: 0,
          slideShadows: false,
          stretch: 0,
          depth: 70,
          modifier: 1.8,
        }}
        pagination={
          showPagination
            ? {
                clickable: true,
              }
            : false
        }
        navigation={
          showNavigation
            ? {
                nextEl: ".swiper-button-next",
                prevEl: ".swiper-button-prev",
              }
            : false
        }
        className="Carousal_001"
        modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
      >
        {images.map((image, index) => (
          <SwiperSlide
            key={`${image.src}-${index}`}
            virtualIndex={index}
            className="h-auto! max-w-full overflow-hidden border border-outline-variant/30"
          >
            <div
              role={onSlideClick ? "button" : undefined}
              tabIndex={onSlideClick ? 0 : undefined}
              onClick={() => onSlideClick?.(index)}
              onKeyDown={(e) => {
                if (!onSlideClick) return;
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSlideClick(index);
                }
              }}
              className={cn(
                "flex h-full min-h-0 flex-col outline-none",
                onSlideClick &&
                  "cursor-pointer focus-visible:ring-1 focus-visible:ring-primary",
              )}
            >
              {image.title || image.year ? (
                <div className="m-2 shrink-0 px-1 text-center">
                  {image.title ? (
                    <p className="line-clamp-2 font-display text-sm leading-snug wrap-break-word text-on-surface md:text-base">
                      {image.title}
                    </p>
                  ) : null}
                  {image.year ? (
                    <p className="mt-0.5 font-display text-xs text-on-surface-variant md:text-sm">
                      {image.year}
                    </p>
                  ) : null}
                </div>
              ) : null}
              <div className="relative aspect-[4/3] max-h-[280px] min-h-0 w-full flex-1 overflow-hidden bg-surface-dim md:aspect-auto md:max-h-none md:min-h-[260px]">
                <img
                  className="h-full w-full object-cover md:min-h-[260px]"
                  src={image.src}
                  alt={image.alt}
                  decoding="async"
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
        {showNavigation && (
          <div>
            <div
              className={cn("swiper-button-next", navButtonClass)}
              role="button"
              aria-label="Next slide"
            >
              <ChevronRightIcon className="size-5" strokeWidth={1.5} />
            </div>
            <div
              className={cn("swiper-button-prev", navButtonClass)}
              role="button"
              aria-label="Previous slide"
            >
              <ChevronLeftIcon className="size-5" strokeWidth={1.5} />
            </div>
          </div>
        )}
      </Swiper>
    </motion.div>
  );
};

export { Carousel_001 };

/**
 * Skiper 47 Carousel_001 — React + Swiper
 * Built with Swiper.js - Read docs to learn more https://swiperjs.com/
 * Illustrations by AarzooAly - https://x.com/AarzooAly
 *
 * License & Usage:
 * - Free to use and modify in both personal and commercial projects.
 * - Attribution to Skiper UI is required when using the free version.
 * - No attribution required with Skiper UI Pro.
 *
 * Feedback and contributions are welcome.
 *
 * Author: @gurvinder-singh02
 * Website: https://gxuri.in
 * Twitter: https://x.com/Gur__vi
 */
