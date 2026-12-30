// Regenerates src/assets/grain.png: a seamless tile of light and dark specks.
// Being semi-transparent, it works on top of any background colour.
// Run with: bun scripts/make-grain.mjs
import sharp from "sharp";

const size = 360; // device pixels, shown at 180 CSS pixels
let seed = 7;
const rand = () => {
	seed = (seed + 0x6d2b79f5) | 0;
	let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
	t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
	return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

const pixels = Buffer.alloc(size * size * 4);
const speck = (x, y, light, alpha) => {
	const i = (((y + size) % size) * size + ((x + size) % size)) * 4;
	pixels.fill(light ? 255 : 0, i, i + 3);
	pixels[i + 3] = Math.max(pixels[i + 3], alpha);
};

for (let n = 0; n < size * size * 0.42; n++) {
	speck((rand() * size) | 0, (rand() * size) | 0, rand() < 0.5, 8 + ((rand() * 4) | 0) * 8);
}
// a few coarser grains keep it from reading as TV static
for (let n = 0; n < size * size * 0.012; n++) {
	const [x, y, light] = [(rand() * size) | 0, (rand() * size) | 0, rand() < 0.5];
	for (const [dx, dy] of [[0, 0], [1, 0], [0, 1]]) speck(x + dx, y + dy, light, 48);
}

await sharp(pixels, { raw: { width: size, height: size, channels: 4 } })
	.png({ palette: true, colours: 16, compressionLevel: 9 })
	.toFile("src/assets/grain.png");
