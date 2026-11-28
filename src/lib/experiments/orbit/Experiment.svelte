<script lang="ts">
	let canvas: HTMLCanvasElement;
	let count = $state(160);

	$effect(() => {
		const ctx = canvas.getContext('2d')!;
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		let w = 0;
		let h = 0;
		const target = { x: 0, y: 0 };

		const resize = () => {
			const r = canvas.getBoundingClientRect();
			w = r.width;
			h = r.height;
			canvas.width = w * dpr;
			canvas.height = h * dpr;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			target.x = w / 2;
			target.y = h / 2;
		};
		resize();

		const n = count;
		const ps = Array.from({ length: n }, () => ({
			x: Math.random() * w,
			y: Math.random() * h,
			vx: (Math.random() - 0.5) * 2,
			vy: (Math.random() - 0.5) * 2
		}));

		const move = (e: PointerEvent) => {
			const r = canvas.getBoundingClientRect();
			target.x = e.clientX - r.left;
			target.y = e.clientY - r.top;
		};
		canvas.addEventListener('pointermove', move);
		const ro = new ResizeObserver(resize);
		ro.observe(canvas);

		const accent = getComputedStyle(canvas).getPropertyValue('--accent').trim() || '#7c9cff';
		let raf = 0;
		const tick = () => {
			ctx.fillStyle = getComputedStyle(canvas).getPropertyValue('--trail').trim() || 'rgba(0,0,0,0.12)';
			ctx.fillRect(0, 0, w, h);
			ctx.fillStyle = accent;
			for (const p of ps) {
				const dx = target.x - p.x;
				const dy = target.y - p.y;
				const d2 = Math.max(dx * dx + dy * dy, 400);
				const f = 220 / d2;
				p.vx = (p.vx + dx * f) * 0.985;
				p.vy = (p.vy + dy * f) * 0.985;
				p.x += p.vx;
				p.y += p.vy;
				ctx.fillRect(p.x, p.y, 1.6, 1.6);
			}
			raf = requestAnimationFrame(tick);
		};
		tick();

		return () => {
			cancelAnimationFrame(raf);
			ro.disconnect();
			canvas.removeEventListener('pointermove', move);
		};
	});
</script>

<div class="wrap">
	<canvas bind:this={canvas}></canvas>
	<label>
		Particles <input type="range" min="20" max="600" step="20" bind:value={count} />
		<output>{count}</output>
	</label>
</div>

<style>
	.wrap {
		display: grid;
		gap: 0.75rem;
	}
	canvas {
		--trail: color-mix(in oklab, var(--bg) 82%, transparent);
		width: 100%;
		aspect-ratio: 16 / 9;
		border-radius: var(--radius);
		background: var(--bg);
		border: 1px solid var(--line);
		touch-action: none;
		cursor: crosshair;
	}
	label {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		font: 500 0.8125rem/1 var(--mono);
		color: var(--muted);
	}
	input {
		flex: 1;
		max-width: 16rem;
		accent-color: var(--accent);
	}
</style>
