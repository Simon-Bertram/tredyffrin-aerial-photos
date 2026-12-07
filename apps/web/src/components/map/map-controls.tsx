"use client";

import { MapStyleControls } from "@/components/map/map-style-controls";
import { MAP_STYLE_OPTIONS } from "@/components/map/map-style-config";
import type { MapVisualStyleId } from "@/components/map/map-types";

interface MapVisualStyleControlsProps {
	selectedStyle: MapVisualStyleId;
	onStyleChange: (nextStyle: MapVisualStyleId) => void;
	className?: string;
}

export function MapVisualStyleControls({
	selectedStyle,
	onStyleChange,
	className,
}: MapVisualStyleControlsProps) {
	return (
		<MapStyleControls
			options={MAP_STYLE_OPTIONS}
			selectedStyle={selectedStyle}
			onStyleChange={onStyleChange}
			className={className}
		/>
	);
}
