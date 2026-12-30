/** Helpers for drawing sand: many tiny squares, placed by a seeded generator. */

export type Random = () => number;

export function seeded(seed: number): Random {
	let state = seed | 0;
	return () => {
		state = (state + 0x6d2b79f5) | 0;
		let t = Math.imul(state ^ (state >>> 15), 1 | state);
		t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
		return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
	};
}

/** Same text, same number. Gives every page its own sand. */
export function hash(text: string): number {
	let value = 2166136261;
	for (const char of text) value = Math.imul(value ^ char.charCodeAt(0), 16777619);
	return value;
}

export function gaussian(rand: Random): number {
	return Math.sqrt(-2 * Math.log(1 - rand())) * Math.cos(2 * Math.PI * rand());
}

/** Colour steps along a list of RGB stops. */
export function ramp(stops: [number, number, number][], steps: number): string[] {
	return Array.from({ length: steps }, (_, i) => {
		const position = (i / (steps - 1)) * (stops.length - 1);
		const from = Math.min(Math.floor(position), stops.length - 2);
		const mix = position - from;
		const [r, g, b] = stops[from].map((c, k) => Math.round(c + (stops[from + 1][k] - c) * mix));
		return `rgb(${r} ${g} ${b})`;
	});
}

/** Draws at device resolution, and again when the width changes. */
export function paint(
	canvas: HTMLCanvasElement,
	draw: (ctx: CanvasRenderingContext2D, width: number, height: number) => void,
) {
	let lastWidth = 0;
	const render = () => {
		const { width, height } = canvas.getBoundingClientRect();
		if (!width || width === lastWidth) return;
		lastWidth = width;
		const scale = Math.min(window.devicePixelRatio || 1, 2);
		canvas.width = Math.round(width * scale);
		canvas.height = Math.round(height * scale);
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.scale(scale, scale);
		draw(ctx, width, height);
	};
	let timer = 0;
	new ResizeObserver(() => {
		clearTimeout(timer);
		timer = window.setTimeout(render, lastWidth ? 150 : 0);
	}).observe(canvas);
}
