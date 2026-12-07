'use client'

import { useCallback, useState } from 'react'

import { MapVisualStyleControls } from '@/components/map/map-controls'
import { MapLocationMarker } from '@/components/map/map-marker'
import { MapSelectedPreview } from '@/components/map/map-selected-preview'
import {
	getMapStylesForVisualStyle,
	getTerrainForVisualStyle,
} from '@/components/map/map-style-config'
import type { MapVisualStyleId } from '@/components/map/map-types'
import { Map as MapRoot, MapControls } from '@/components/ui/map'
import { useCoarsePointer } from '@/hooks/use-coarse-pointer'
import { useInitialMapZoom } from '@/hooks/use-initial-map-zoom'
import type { MapLocationRecord } from '@/lib/locations'
import { cn } from '@/lib/utils'

/** Tredyffrin area — MapLibre uses [longitude, latitude] (GeoJSON order). */
const TREDDYFFRIN_CENTER: [number, number] = [-75.483168, 40.0402]

interface MapProps {
	locations: MapLocationRecord[]
}

export const TredyffrinMap = ({ locations }: MapProps) => {
	const [selectedStyle, setSelectedStyle] =
		useState<MapVisualStyleId>('streets')
	const [selectedSlug, setSelectedSlug] = useState<string | null>(null)
	const isCoarsePointer = useCoarsePointer()
	const initialZoom = useInitialMapZoom(10, 11)
	const mapStyles = getMapStylesForVisualStyle(selectedStyle)
	const terrain3d = getTerrainForVisualStyle(selectedStyle)

	const selectedLocation =
		locations.find((location) => location.slug === selectedSlug) ?? null

	const handleSelect = useCallback((slug: string) => {
		setSelectedSlug((prev) => (prev === slug ? null : slug))
	}, [])

	const handleClosePreview = useCallback(() => {
		setSelectedSlug(null)
	}, [])

	const hasSheetOpen = isCoarsePointer && selectedLocation !== null

	return (
		<MapRoot
			className="h-[72dvh] min-h-105 w-full max-w-full touch-none md:h-[75vh] md:min-h-80"
			center={TREDDYFFRIN_CENTER}
			zoom={initialZoom}
			styles={mapStyles}
			terrain3d={terrain3d}
			canvasContextAttributes={{ antialias: true }}
		>
			<MapControls
				className={cn(
					'pr-[max(0.5rem,env(safe-area-inset-right))] pb-[max(0.5rem,env(safe-area-inset-bottom))]',
					hasSheetOpen && 'bottom-[min(18rem,42%)] sm:bottom-[min(20rem,45%)]'
				)}
			/>
			<MapVisualStyleControls
				selectedStyle={selectedStyle}
				onStyleChange={setSelectedStyle}
				className={cn(
					hasSheetOpen &&
						'top-auto right-auto bottom-[min(18rem,42%)] left-2 sm:bottom-[min(20rem,45%)]'
				)}
			/>
			{locations.map((location) => (
				<MapLocationMarker
					key={location.slug}
					location={location}
					mapVisualStyle={selectedStyle}
					isCoarsePointer={isCoarsePointer}
					isSelected={selectedSlug === location.slug}
					onSelect={handleSelect}
				/>
			))}
			{isCoarsePointer ? (
				<MapSelectedPreview
					location={selectedLocation}
					mapVisualStyle={selectedStyle}
					onClose={handleClosePreview}
				/>
			) : null}
		</MapRoot>
	)
}
