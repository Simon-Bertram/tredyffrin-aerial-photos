'use client'

import { motion } from 'framer-motion'
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import type { Swiper as SwiperType } from 'swiper'
import {
	Autoplay,
	EffectCoverflow,
	Navigation,
	Pagination,
} from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css/effect-coverflow'
import 'swiper/css/pagination'
import 'swiper/css/navigation'
import 'swiper/css'
import 'swiper/css/effect-cards'

import { cn } from '@/lib/utils'

export interface Carousel001Image {
	src: string
	alt: string
	title?: string
	year?: string
}

export interface Carousel001BreakpointConfig {
	slidesPerView?: number
	slidesPerGroup?: number
	spaceBetween?: number
}

export type Carousel001Breakpoints = Record<number, Carousel001BreakpointConfig>

const navButtonClass =
	'flex size-11 items-center justify-center rounded-none border-0 bg-surface-container-low p-0 text-on-surface [--swiper-navigation-color:var(--on-surface)] shadow-[0_12px_24px_color-mix(in_srgb,var(--on-surface)_4%,transparent)] transition-colors after:hidden hover:bg-primary hover:text-white hover:[--swiper-navigation-color:white] sm:size-10'

/** Show a compact slide counter on small viewports when the set is large. */
const SLIDE_COUNTER_THRESHOLD = 15

export const buildDefaultCarousel001Breakpoints = (
	spaceBetween: number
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
})

export const defaultCarousel001SlidesPerView = 1.15
export const defaultCarousel001SlidesPerGroup = 1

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
	images: Carousel001Image[]
	className?: string
	showPagination?: boolean
	showNavigation?: boolean
	loop?: boolean
	autoplay?: boolean
	autoplayDelay?: number
	spaceBetween?: number
	slidesPerView?: number
	slidesPerGroup?: number
	breakpoints?: Carousel001Breakpoints
	onSlideClick?: (index: number) => void
}) => {
	const delayMs = autoplayDelay ?? 1500
	const swiperRef = useRef<SwiperType | null>(null)
	const [activeSlide, setActiveSlide] = useState(0)
	const showSlideCounter =
		showPagination && images.length > SLIDE_COUNTER_THRESHOLD

	useEffect(() => {
		const swiper = swiperRef.current
		if (!swiper?.autoplay) {
			return
		}
		if (autoplay) {
			swiper.autoplay.start()
		} else {
			swiper.autoplay.stop()
		}
	}, [autoplay])

	/** Wider viewports need *higher* slidesPerView so each slide stays narrower; lowering it widens cards and makes coverflow read as heavier overlap. */
	const carouselBreakpoints =
		breakpoints ?? buildDefaultCarousel001Breakpoints(spaceBetween)
	const css = `
  .Carousal_001 {
    padding-bottom: 3.5rem !important;
    overflow: hidden;
  }
  .Carousal_001 .swiper-pagination {
    max-width: 100%;
    overflow: hidden;
    bottom: 0.5rem;
    width: 100%;
  }
  .Carousal_001 .swiper-pagination-bullet {
    background: color-mix(in srgb, var(--on-surface) 35%, transparent);
    opacity: 1;
    margin: 0 !important;
    box-sizing: content-box;
    padding: 14px;
    background-clip: content-box;
  }
  .Carousal_001 .swiper-pagination-bullet-active {
    background: var(--primary);
  }
  .Carousal_001 .swiper-pagination-bullet:focus-visible {
    outline: 2px solid var(--primary);
    outline-offset: 2px;
  }
  `
	return (
		<motion.div
			initial={{ opacity: 0, translateY: 20 }}
			animate={{ opacity: 1, translateY: 0 }}
			transition={{
				duration: 0.3,
				delay: 0.5,
			}}
			className={cn('relative w-full max-w-4xl overflow-hidden', className)}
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
					swiperRef.current = swiper
					setActiveSlide(swiper.realIndex)
				}}
				onSlideChange={(swiper: SwiperType) => {
					setActiveSlide(swiper.realIndex)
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
								dynamicBullets: true,
								dynamicMainBullets: 3,
							}
						: false
				}
				navigation={
					showNavigation
						? {
								nextEl: '.swiper-button-next',
								prevEl: '.swiper-button-prev',
							}
						: false
				}
				className="Carousal_001"
				modules={[EffectCoverflow, Autoplay, Pagination, Navigation]}
			>
				{images.map((image, index) => {
					const slideBody = (
						<>
							{image.title || image.year ? (
								<div className="m-2 shrink-0 px-1 text-center">
									{image.title ? (
										<p className="font-display text-on-surface line-clamp-2 text-sm leading-snug wrap-break-word md:text-base">
											{image.title}
										</p>
									) : null}
									{image.year ? (
										<p className="font-display text-on-surface-variant mt-0.5 text-xs md:text-sm">
											{image.year}
										</p>
									) : null}
								</div>
							) : null}
							<div className="bg-surface-dim relative aspect-[4/3] max-h-[280px] min-h-0 w-full flex-1 overflow-hidden md:aspect-auto md:max-h-none md:min-h-[260px]">
								<img
									className="h-full w-full object-cover md:min-h-[260px]"
									src={image.src}
									alt={image.alt}
									decoding="async"
								/>
							</div>
						</>
					)
					const slideClassName = cn(
						'flex h-full min-h-0 flex-col outline-none',
						onSlideClick &&
							'focus-visible:ring-primary cursor-pointer border-0 bg-transparent p-0 text-left focus-visible:ring-1'
					)

					return (
						<SwiperSlide
							key={`${image.src}-${index}`}
							virtualIndex={index}
							className="border-outline-variant/30 h-auto! max-w-full overflow-hidden border"
						>
							{onSlideClick ? (
								<button
									type="button"
									onClick={() => onSlideClick(index)}
									className={slideClassName}
								>
									{slideBody}
								</button>
							) : (
								<div className={slideClassName}>{slideBody}</div>
							)}
						</SwiperSlide>
					)
				})}
				{showNavigation && (
					<div>
						<button
							type="button"
							className={cn('swiper-button-next', navButtonClass)}
							aria-label="Next slide"
						>
							<ChevronRightIcon className="size-5" strokeWidth={1.5} />
						</button>
						<button
							type="button"
							className={cn('swiper-button-prev', navButtonClass)}
							aria-label="Previous slide"
						>
							<ChevronLeftIcon className="size-5" strokeWidth={1.5} />
						</button>
					</div>
				)}
			</Swiper>
			{showSlideCounter ? (
				<p
					className="font-display text-on-surface mt-1 text-center text-xs sm:hidden"
					aria-live="polite"
					aria-atomic="true"
				>
					<span className="sr-only">
						{`Slide ${activeSlide + 1} of ${images.length}`}
					</span>
					<span aria-hidden="true">
						{activeSlide + 1} / {images.length}
					</span>
				</p>
			) : null}
		</motion.div>
	)
}

export { Carousel_001 }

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
