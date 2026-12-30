type Ramp = [tone: number, color: string][];
interface Theme {
	/** What the scenario tree is drawn with. */
	inks: Ramp;
	/** What the portrait is drawn with, and its tone that equals the page colour. */
	portrait: Ramp;
	portraitGround: number;
}

/**
 * "night" is the site. "light" is the same style on Paper's muted white, kept
 * for projects that need a white page: change this one word to see it. The
 * page colours of both are at the top of src/styles/global.css.
 */
export const theme: "night" | "light" = "night";

const themes: Record<"night" | "light", Theme> = {
	night: {
		inks: [
			[0, "#0e191d"],
			[0.03, "#0e191d"],
			[0.12, "#15252a"],
			[0.26, "#3c1b1b"],
			[0.46, "#80281a"],
			[0.7, "#bb401f"],
			[0.9, "#d96c31"],
			[1, "#eba561"],
		],
		portrait: [
			[0, "#0e191d"],
			[0.03, "#0e191d"],
			[0.36, "#42525a"],
			[0.7, "#a3aeac"],
			[1, "#e9eeec"],
		],
		portraitGround: 0,
	},
	light: {
		inks: [
			[0, "#e9eeec"],
			[0.1, "#e9eeec"],
			[0.3, "#efb678"],
			[0.5, "#d9662f"],
			[0.72, "#a83420"],
			[0.92, "#46282b"],
			[1, "#16323a"],
		],
		portrait: [
			[0, "#16323a"],
			[0.5, "#7d8f90"],
			[0.97, "#e9eeec"],
			[1, "#e9eeec"],
		],
		portraitGround: 1,
	},
};

export const { inks, portrait, portraitGround } = themes[theme];
