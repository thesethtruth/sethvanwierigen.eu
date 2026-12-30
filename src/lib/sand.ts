/**
 * Draws a grayscale light map as sand. Every pixel gets exactly one ink; blue
 * noise decides which of the two nearest inks it is, so tones build up from
 * evenly spread grains and flat areas stay completely clean.
 */

const VERTEX = "attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }";

const FRAGMENT = `
precision highp float;
uniform sampler2D light, noise;
uniform vec2 size, scale, offset, picture;
uniform vec4 fade;
uniform float grain, ground, dust, reveal;
uniform float stops[8];
uniform vec3 inks[8];

void main() {
	vec2 pixel = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y);
	vec2 at = pixel / size;
	vec2 spot = vec2(at.x, (at.y - picture.x) / picture.y);
	float tone = texture2D(light, spot * scale + offset).r;

	// Edges sink into the page colour (top, right, bottom, left).
	vec4 edge = vec4(spot.y, 1.0 - spot.x, 1.0 - spot.y, spot.x);
	vec4 kept = smoothstep(vec4(0.0), max(fade, 0.0001), edge);
	tone = mix(ground, tone, kept.x * kept.y * kept.z * kept.w);

	// Loose sand around the picture's middle line: next to none on the left,
	// thinly spread over nearly the whole height on the right.
	float spread = mix(0.05, 0.85, pow(at.x, 1.4));
	float away = abs(at.y - picture.x - 0.5 * picture.y) / spread;
	tone += dust * smoothstep(0.0, 1.0, at.x) * exp(-pow(away, 1.6)) * (1.0 - tone);

	float sweep = smoothstep(0.0, 0.6, reveal * 1.6 - at.x);
	tone = mix(ground, tone, sweep);

	float threshold = texture2D(noise, (floor(pixel / grain) + 0.5) / 128.0).r;
	vec3 color = inks[0];
	for (int i = 0; i < 7; i++) {
		if (tone >= stops[i] && stops[i + 1] > stops[i]) {
			float mixed = (tone - stops[i]) / (stops[i + 1] - stops[i]);
			color = mixed > threshold ? inks[i + 1] : inks[i];
		}
	}
	gl_FragColor = vec4(color, 1.0);
}`;

type Ink = [stop: number, color: string];

function load(src: string) {
	const image = new Image();
	image.src = src;
	return image.decode().then(() => image);
}

function compile(gl: WebGLRenderingContext) {
	const program = gl.createProgram();
	for (const [type, source] of [
		[gl.VERTEX_SHADER, VERTEX],
		[gl.FRAGMENT_SHADER, FRAGMENT],
	] as const) {
		const shader = gl.createShader(type);
		if (!shader) return null;
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		gl.attachShader(program, shader);
	}
	gl.linkProgram(program);
	return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null;
}

export async function drawSand(canvas: HTMLCanvasElement) {
	const { light = "", noise = "", inks = "[]", ground = "0", dust = "0", focus = "0.5" } = canvas.dataset;
	const [lightMap, noiseMap] = await Promise.all([load(light), load(noise)]);
	const gl = canvas.getContext("webgl", { alpha: false, antialias: false });
	if (!gl) return;

	const ramp: Ink[] = JSON.parse(inks);
	const padded = Array.from({ length: 8 }, (_, i) => ramp[Math.min(i, ramp.length - 1)]);
	const focusX = Number(focus);
	let program: WebGLProgram | null = null;
	const at = (name: string) => program && gl.getUniformLocation(program, name);

	const setup = () => {
		program = compile(gl);
		if (!program) return;
		gl.useProgram(program);
		gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
		gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
		gl.enableVertexAttribArray(0);
		gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
		[lightMap, noiseMap].forEach((image, unit) => {
			const [filter, wrap] = unit ? [gl.NEAREST, gl.REPEAT] : [gl.LINEAR, gl.CLAMP_TO_EDGE];
			gl.activeTexture(gl.TEXTURE0 + unit);
			gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
			gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, image);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
			gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
		});
		gl.uniform1i(at("light"), 0);
		gl.uniform1i(at("noise"), 1);
		gl.uniform1f(at("ground"), Number(ground));
		gl.uniform1f(at("dust"), Number(dust));
		gl.uniform1fv(at("stops"), padded.map(([stop], i) => (i < ramp.length ? stop : 2)));
		gl.uniform3fv(
			at("inks"),
			padded.flatMap(([, hex]) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)),
		);
	};

	const draw = (reveal: number) => {
		// Standard screens get twice the pixels, scaled down by the browser, so
		// that crests stay smooth while the grain keeps its size.
		const ratio = window.devicePixelRatio || 1;
		const sharp = ratio >= 1.5;
		const density = sharp ? ratio : ratio * 2;
		const width = Math.round(canvas.clientWidth * density);
		const height = Math.round(canvas.clientHeight * density);
		if (!width || !height || !program) return;
		if (canvas.width !== width || canvas.height !== height) {
			canvas.width = width;
			canvas.height = height;
			gl.viewport(0, 0, width, height);
		}
		// The picture fills the canvas, or stands in it at the height and distance
		// from the bottom that CSS gives. A narrow box shows part of the width,
		// placed by focus; a wide one stretches the picture.
		const style = getComputedStyle(canvas);
		const share = (name: string) => (parseFloat(style.getPropertyValue(name)) || 0) / canvas.clientHeight;
		const tall = share("--picture-height") || 1;
		gl.uniform2f(at("picture"), 1 - share("--picture-bottom") - tall, tall);
		const image = lightMap.width / lightMap.height;
		const box = width / (height * tall);
		const scale = [Math.min(1, box / image), 1];
		gl.uniform2f(at("size"), width, height);
		gl.uniform2f(at("scale"), scale[0], scale[1]);
		gl.uniform2f(at("offset"), (1 - scale[0]) * focusX, 0);
		gl.uniform1f(at("grain"), sharp ? Math.max(1, Math.round(ratio * 0.6)) : 2);
		const fade = style.getPropertyValue("--fade") || "0 0 0 0";
		gl.uniform4fv(at("fade"), fade.trim().split(/\s+/).map(Number));
		gl.uniform1f(at("reveal"), reveal);
		gl.drawArrays(gl.TRIANGLES, 0, 3);
	};

	setup();
	let settled = !canvas.hasAttribute("data-reveal");
	if (!settled) {
		const start = performance.now();
		const step = (now: number) => {
			const time = Math.min(1, (now - start) / 1600);
			draw(1 - (1 - time) ** 3);
			if (time < 1) requestAnimationFrame(step);
			else settled = true;
		};
		requestAnimationFrame(step);
	}
	const resize = new ResizeObserver(() => settled && draw(1));
	resize.observe(canvas);
	// Browsers allow only a handful of WebGL canvases, so give this one back
	// once the visitor has moved to a page without it.
	const release = () => {
		if (canvas.isConnected) return;
		document.removeEventListener("astro:after-swap", release);
		resize.disconnect();
		gl.getExtension("WEBGL_lose_context")?.loseContext();
	};
	document.addEventListener("astro:after-swap", release);
	canvas.addEventListener("webglcontextlost", (event) => event.preventDefault());
	canvas.addEventListener("webglcontextrestored", () => {
		setup();
		draw(1);
	});
	canvas.dataset.drawn = "";
}
