"use client";

import { useEffect, useState } from "react";

function getCoarsePointer(): boolean {
	if (typeof window === "undefined") {
		return false;
	}
	return window.matchMedia("(pointer: coarse)").matches;
}

/** True when the primary pointer is coarse (touch), false for mouse/trackpad. */
export function useCoarsePointer(): boolean {
	const [isCoarse, setIsCoarse] = useState(getCoarsePointer);

	useEffect(() => {
		const mediaQuery = window.matchMedia("(pointer: coarse)");
		const handleChange = () => {
			setIsCoarse(mediaQuery.matches);
		};
		handleChange();
		mediaQuery.addEventListener("change", handleChange);
		return () => {
			mediaQuery.removeEventListener("change", handleChange);
		};
	}, []);

	return isCoarse;
}
