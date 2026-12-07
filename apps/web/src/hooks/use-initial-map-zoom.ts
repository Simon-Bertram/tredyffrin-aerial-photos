"use client";

import { useState } from "react";

const DESKTOP_MIN_WIDTH = "(min-width: 768px)";

function readInitialZoom(mobileZoom: number, desktopZoom: number): number {
	if (typeof window === "undefined") {
		return mobileZoom;
	}
	return window.matchMedia(DESKTOP_MIN_WIDTH).matches
		? desktopZoom
		: mobileZoom;
}

/** Zoom for the first map create: mobile overview vs desktop crop. */
export function useInitialMapZoom(
	mobileZoom = 10,
	desktopZoom = 11,
): number {
	const [zoom] = useState(() => readInitialZoom(mobileZoom, desktopZoom));
	return zoom;
}
