"use client";

import { Camera } from "lucide-react";

import { MapMarker, MarkerContent, MarkerTooltip } from "@/components/ui/map";
import type { MapVisualStyleId } from "@/components/map/map-types";
import type { MapLocationRecord } from "@/lib/locations";
import { cn } from "@/lib/utils";
import { LocationMarkerTooltipCard } from "@/components/map/location-marker-tooltip-card";
import { ErrorBoundary } from "@/components/ui/error-boundary";

interface MapLocationMarkerProps {
	location: MapLocationRecord;
	mapVisualStyle: MapVisualStyleId;
	/** When true, use tap-to-select instead of navigate-on-click. */
	isCoarsePointer?: boolean;
	isSelected?: boolean;
	onSelect?: (slug: string) => void;
}

export function MapLocationMarker({
	location,
	mapVisualStyle,
	isCoarsePointer = false,
	isSelected = false,
	onSelect,
}: MapLocationMarkerProps) {
	const detailPath = `/locations/${location.slug}`;
	const multiplePhotos = location.photos.length > 1;

	const isOnImagery = mapVisualStyle === "terrain";
	const isDarkStyle = mapVisualStyle === "dark";

	const markerLinkLabel = isCoarsePointer
		? isSelected
			? `Hide preview for ${location.name}`
			: multiplePhotos
				? `Preview ${location.name}, ${location.photos.length} photos`
				: `Preview ${location.name}`
		: multiplePhotos
			? `View details for ${location.name}, ${location.photos.length} photos`
			: `View details for ${location.name}`;

	const handleNavigateToLocation = (path: string) => {
		if (typeof window === "undefined") return;
		window.location.assign(path);
	};

	return (
		<MapMarker
			longitude={location.coordinates.longitude}
			latitude={location.coordinates.latitude}
			onClick={(e) => {
				e.stopPropagation();
				if (isCoarsePointer) {
					onSelect?.(location.slug);
					return;
				}
				handleNavigateToLocation(detailPath);
			}}
		>
			<MarkerContent>
				<button
					type="button"
					aria-label={markerLinkLabel}
					aria-pressed={isCoarsePointer ? isSelected : undefined}
					className={cn(
						"group relative flex size-12 items-center justify-center",
						"cursor-pointer rounded-none outline-none",
						"focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
						"focus-visible:ring-offset-background",
						isSelected && "z-20",
					)}
				>
					<span
						className={cn(
							"relative flex size-8 items-center justify-center rounded-none",
							isDarkStyle
								? "bg-surface text-primary"
								: "bg-primary text-primary-foreground",
							"shadow-[0_8px_20px_color-mix(in_srgb,var(--primary)_35%,transparent)]",
							"ring-1 ring-inset ring-[color-mix(in_srgb,white_18%,transparent)]",
							"transition-transform duration-200 group-hover:scale-[1.08]",
							isSelected &&
								"scale-110 ring-2 ring-on-surface shadow-[0_12px_28px_color-mix(in_srgb,var(--on-surface)_28%,transparent)]",
						)}
					>
						{multiplePhotos && (
							<span
								aria-hidden
								className={cn(
									"absolute -right-2 -top-2 z-10 flex min-h-4 min-w-4",
									"items-center justify-center rounded-none px-1 py-px",
									"bg-surface text-primary font-display italic",
									"text-[10px] leading-none tabular-nums",
									"ring-1 ring-primary/50",
									"shadow-[0_2px_6px_color-mix(in_srgb,var(--on-surface)_15%,transparent)]",
								)}
							>
								{location.photos.length}
							</span>
						)}
						<Camera className="size-4" strokeWidth={1.75} aria-hidden />
					</span>
				</button>
			</MarkerContent>

			{!isCoarsePointer ? (
				<MarkerTooltip className="w-[min(22rem,calc(100vw-2rem))] p-0 sm:w-108">
					<ErrorBoundary
						fallback={
							<article className="bg-surface-container-lowest p-4">
								<h3 className="font-display text-[1.05rem] leading-tight text-on-surface">
									{location.name}
								</h3>
								<a
									href={detailPath}
									className={cn(
										"mt-3 inline-flex text-sm underline",
										"text-on-surface-variant hover:text-on-surface",
									)}
								>
									View details
								</a>
							</article>
						}
					>
						<LocationMarkerTooltipCard
							location={location}
							detailPath={detailPath}
							isOnImagery={isOnImagery}
							onNavigate={handleNavigateToLocation}
							variant="tooltip"
						/>
					</ErrorBoundary>
				</MarkerTooltip>
			) : null}
		</MapMarker>
	);
}
