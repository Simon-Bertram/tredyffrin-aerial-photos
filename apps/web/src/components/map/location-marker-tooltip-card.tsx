"use client";

import { useEffect, useState, type KeyboardEvent, type MouseEvent } from "react";
import { Camera, ChevronLeft, ChevronRight, X } from "lucide-react";

import type { MapLocationRecord } from "@/lib/locations";
import { cn } from "@/lib/utils";

interface LocationMarkerTooltipCardProps {
	location: MapLocationRecord;
	detailPath: string;
	isOnImagery: boolean;
	onNavigate?: (path: string) => void;
	/** Desktop hover popup vs mobile docked peek card. */
	variant?: "tooltip" | "sheet";
	onClose?: () => void;
}

export function LocationMarkerTooltipCard({
	location,
	detailPath,
	isOnImagery,
	onNavigate,
	variant = "tooltip",
	onClose,
}: LocationMarkerTooltipCardProps) {
	const isSheet = variant === "sheet";
	const hasPhotos = location.photos.length > 0;
	const multiplePhotos = location.photos.length > 1;

	const maxPhotoIndex = Math.max(location.photos.length - 1, 0);
	const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
	const [isDetailsOpen, setIsDetailsOpen] = useState(false);

	useEffect(() => {
		setCurrentPhotoIndex((prev) => Math.min(prev, maxPhotoIndex));
	}, [maxPhotoIndex]);

	useEffect(() => {
		setIsDetailsOpen(false);
	}, [location.slug]);

	const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>) => {
		if (!onNavigate) {
			return;
		}

		event.preventDefault();
		onNavigate(detailPath);
	};

	const handleLinkKeyDown = (event: KeyboardEvent<HTMLAnchorElement>) => {
		if (!onNavigate || (event.key !== "Enter" && event.key !== " ")) {
			return;
		}

		event.preventDefault();
		onNavigate(detailPath);
	};

	const goToNextPhoto = (event: MouseEvent<HTMLButtonElement>) => {
		event.preventDefault();
		event.stopPropagation();
		if (location.photos.length === 0) {
			return;
		}
		setCurrentPhotoIndex((prev) => (prev + 1) % location.photos.length);
	};

	const goToPrevPhoto = (event: MouseEvent<HTMLButtonElement>) => {
		event.preventDefault();
		event.stopPropagation();
		if (location.photos.length === 0) {
			return;
		}
		setCurrentPhotoIndex(
			(prev) => (prev - 1 + location.photos.length) % location.photos.length,
		);
	};

	const activePhoto =
		location.photos[currentPhotoIndex] ?? location.photos[0];
	const activePreviewSrc =
		activePhoto?.previewSrc ?? activePhoto?.src;
	const activePhotoDirection = activePhoto?.direction ?? "Direction unknown";
	const activePhotoDate = activePhoto?.photoDate ?? "Date unknown";

	return (
		<article
			className={cn(
				"bg-surface-container-lowest relative overflow-hidden",
				"ring-1 ring-inset ring-[color-mix(in_srgb,var(--outline-variant)_20%,transparent)]",
				"shadow-[0_32px_48px_color-mix(in_srgb,var(--on-surface)_6%,transparent)]",
				"focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2",
				"focus-within:ring-offset-background",
				isSheet && "pb-[env(safe-area-inset-bottom)]",
			)}
		>
			{!isSheet ? (
				<a
					href={detailPath}
					data-testid="location-preview-card"
					onClick={handleLinkClick}
					onKeyDown={handleLinkKeyDown}
					aria-label={`Open details for ${location.name}`}
					className="absolute inset-0 z-10 outline-none"
				>
					<span className="sr-only">Open details for {location.name}</span>
				</a>
			) : null}

			{isSheet && onClose ? (
				<button
					type="button"
					aria-label="Close preview"
					data-testid="location-preview-close"
					onClick={(event) => {
						event.preventDefault();
						event.stopPropagation();
						onClose();
					}}
					className={cn(
						"absolute top-2 right-2 z-30 flex size-11 items-center justify-center",
						"bg-on-surface/75 text-surface outline-none",
						"focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
						"focus-visible:ring-offset-background",
					)}
				>
					<X className="size-4" aria-hidden />
				</button>
			) : null}

			<div
				className={cn(
					"relative bg-surface-dim",
					isSheet ? "h-44 sm:h-52" : "h-52 sm:h-60",
				)}
			>
				{isSheet ? (
					<a
						href={detailPath}
						data-testid="location-preview-card"
						onClick={handleLinkClick}
						onKeyDown={handleLinkKeyDown}
						aria-label={`Open details for ${location.name}`}
						className="absolute inset-0 z-10 outline-none"
					>
						<span className="sr-only">Open details for {location.name}</span>
					</a>
				) : null}
				{multiplePhotos ? (
					<>
						<img
							src={activePreviewSrc}
							alt={activePhoto?.alt ?? `Preview image for ${location.name}`}
							className="h-full w-full object-cover"
							loading="lazy"
						/>
						<button
							type="button"
							aria-label="Previous photo"
							data-testid="slider-prev-button"
							onClick={goToPrevPhoto}
							className={cn(
								"absolute left-2 top-1/2 z-20 -translate-y-1/2 rounded-none p-2.5",
								"bg-on-surface/75 text-surface",
								"focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
								"focus-visible:ring-offset-background outline-none",
							)}
						>
							<ChevronLeft className="size-4" aria-hidden />
						</button>
						<button
							type="button"
							aria-label="Next photo"
							data-testid="slider-next-button"
							onClick={goToNextPhoto}
							className={cn(
								"absolute right-2 top-1/2 z-20 -translate-y-1/2 rounded-none p-2.5",
								"bg-on-surface/75 text-surface",
								"focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
								"focus-visible:ring-offset-background outline-none",
							)}
						>
							<ChevronRight className="size-4" aria-hidden />
						</button>
					</>
				) : hasPhotos ? (
					<img
						src={
							location.photos[0].previewSrc ?? location.photos[0].src
						}
						alt={location.photos[0].alt}
						className="h-full w-full object-cover"
						loading="lazy"
					/>
				) : (
					<div className="flex h-full w-full items-center justify-center bg-surface-container font-display italic text-on-surface-variant">
						No plate on file
					</div>
				)}
			</div>

			<div className="space-y-2 px-4 pt-4 pb-4">
				<h3 className="font-display text-[1.05rem] font-normal leading-tight wrap-break-word text-on-surface">
					{location.name}
				</h3>

				{isSheet ? (
					<div className="relative z-20 flex flex-wrap items-center gap-3">
						<a
							href={detailPath}
							data-testid="location-open-cta"
							onClick={handleLinkClick}
							onKeyDown={handleLinkKeyDown}
							className={cn(
								"inline-flex min-h-11 items-center px-3 font-sans text-sm uppercase tracking-[0.14em]",
								"bg-primary text-primary-foreground outline-none",
								"focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
							)}
						>
							Open location
						</a>
						<button
							type="button"
							data-testid="location-details-toggle"
							aria-expanded={isDetailsOpen}
							onClick={(event) => {
								event.preventDefault();
								event.stopPropagation();
								setIsDetailsOpen((prev) => !prev);
							}}
							className={cn(
								"inline-flex min-h-11 items-center px-2 font-sans text-sm uppercase tracking-[0.14em]",
								"text-on-surface-variant underline underline-offset-4 outline-none",
								"focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
							)}
						>
							{isDetailsOpen ? "Hide details" : "Details"}
						</button>
					</div>
				) : null}

				{(!isSheet || isDetailsOpen) && location.shortDescription ? (
					<p className="text-sm leading-relaxed wrap-break-word text-on-surface-variant">
						{location.shortDescription}
					</p>
				) : null}

				<div
					className={cn(
						"mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 font-sans text-xs tracking-[0.02em] sm:text-[11px]",
						isOnImagery
							? cn(
									"bg-on-surface/88 text-surface",
									"px-2 py-1.5 backdrop-blur-md",
									"shadow-[0_6px_18px_color-mix(in_srgb,var(--on-surface)_30%,transparent)]",
								)
							: "text-on-surface-variant",
					)}
				>
					<Camera className="size-3.5 shrink-0" strokeWidth={1.75} />
					<span>{activePhotoDirection}</span>
					<span aria-hidden="true" className="opacity-60">
						&middot;
					</span>
					<span>{activePhotoDate}</span>
					{multiplePhotos && (
						<>
							<span aria-hidden="true" className="opacity-60">
								&middot;
							</span>
							<span className="tabular-nums">
								{currentPhotoIndex + 1}&thinsp;/&thinsp;
								{location.photos.length}
							</span>
						</>
					)}
				</div>
			</div>
		</article>
	);
}
