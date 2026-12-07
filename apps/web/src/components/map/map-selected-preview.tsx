"use client";

import { useEffect } from "react";

import { LocationMarkerTooltipCard } from "@/components/map/location-marker-tooltip-card";
import type { MapVisualStyleId } from "@/components/map/map-types";
import { useMap } from "@/components/ui/map";
import type { MapLocationRecord } from "@/lib/locations";
import { cn } from "@/lib/utils";

const SHEET_BOTTOM_PADDING = 300;

interface MapSelectedPreviewProps {
	location: MapLocationRecord | null;
	mapVisualStyle: MapVisualStyleId;
	onClose: () => void;
}

export function MapSelectedPreview({
	location,
	mapVisualStyle,
	onClose,
}: MapSelectedPreviewProps) {
	const { map, isLoaded } = useMap();
	const isOnImagery = mapVisualStyle === "terrain";

	useEffect(() => {
		if (!isLoaded || !map) return;

		const handleMapClick = () => {
			onClose();
		};

		map.on("click", handleMapClick);
		return () => {
			map.off("click", handleMapClick);
		};
	}, [isLoaded, map, onClose]);

	useEffect(() => {
		if (!isLoaded || !map) return;

		if (!location) {
			map.easeTo({
				padding: { top: 0, bottom: 0, left: 0, right: 0 },
				duration: 300,
			});
			return;
		}

		map.easeTo({
			center: [
				location.coordinates.longitude,
				location.coordinates.latitude,
			],
			padding: {
				top: 48,
				bottom: SHEET_BOTTOM_PADDING,
				left: 40,
				right: 40,
			},
			duration: 400,
		});
	}, [isLoaded, location, map]);

	if (!location) {
		return null;
	}

	const detailPath = `/locations/${location.slug}`;

	const handleNavigate = (path: string) => {
		if (typeof window === "undefined") return;
		window.location.assign(path);
	};

	return (
		<div
			className={cn(
				"pointer-events-none absolute inset-x-0 bottom-0 z-30",
				"px-0",
			)}
			role="dialog"
			aria-label={`Preview for ${location.name}`}
		>
			<div
				className="pointer-events-auto w-full max-w-full touch-auto"
				onClick={(event) => event.stopPropagation()}
				onKeyDown={(event) => event.stopPropagation()}
			>
				<LocationMarkerTooltipCard
					location={location}
					detailPath={detailPath}
					isOnImagery={isOnImagery}
					onNavigate={handleNavigate}
					variant="sheet"
					onClose={onClose}
				/>
			</div>
		</div>
	);
}
