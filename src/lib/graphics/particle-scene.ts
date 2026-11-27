import { canvasRatio } from "./render-budget.ts";
export type ParticleVariant =
  "knot" | "mobius" | "wave" | "filaments" | "binary" | "network" | "neural";
export type ParticlePort = { x: number; y: number };
export type ParticlePorts = Record<
  "top" | "right" | "bottom" | "left",
  ParticlePort
>;
const ports = new WeakMap<HTMLCanvasElement, ParticlePorts>();
export const getParticlePorts = (canvas: HTMLCanvasElement) =>
  ports.get(canvas);
type ParticleTarget = {
  x: number;
  y: number;
  width: number;
  height: number;
  variant: ParticleVariant;
  progress: number;
  opacity: number;
};
const TAU = Math.PI * 2;
const clamp = (x: number, min = 0, max = 1) => Math.max(min, Math.min(max, x));
const smooth = (value: number) => {
  const n = clamp(value);
  return n * n * (3 - 2 * n);
};

/** Section-local surfaces evolve with scroll while remaining inside their own canvas. */
export function createParticleScene(
  canvas: HTMLCanvasElement,
  getVariant: () => ParticleVariant,
  isPaused: () => boolean,
) {
  const ctx = canvas.getContext("2d", { alpha: true });
  if (!ctx) return;
  const compact = matchMedia("(max-width: 760px)").matches;
  const large =
    canvas.getBoundingClientRect().width > 500 &&
    canvas.getBoundingClientRect().height > 350;
  const flowing = getVariant() === "neural";
  const columns = flowing
    ? compact
      ? 72
      : 112
    : compact
      ? 120
      : large
        ? 260
        : 162;
  const rows = flowing ? 64 : compact ? 40 : large ? 82 : 52;
  const count = columns * rows;
  const seeds = new Float32Array(count * 3);
  const positions = new Float32Array(count * 3);
  const points = new Float32Array(count * 4);
  const bins: number[][] = Array.from({ length: 12 }, () => []);
  for (let i = 0; i < count; i++) {
    const x = Math.floor(i / rows),
      y = i % rows;
    const hash = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    const random = hash - Math.floor(hash);
    seeds[i * 3] = (x + random * 0.95) / columns;
    seeds[i * 3 + 1] = (y + ((random * 17.3) % 1) * 0.95) / rows;
    seeds[i * 3 + 2] = random;
  }
  let width = 1,
    height = 1,
    ratio = 1;
  let time = 0,
    last = 0,
    frame = 0,
    lastRender = 0;
  let visible = false,
    initialized = false;
  let previousScroll = -1;

  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  const anchor = { x: 0, y: 0, width: 1, height: 1, opacity: 0 };
  const section = canvas.closest("section");
  const currentPorts: ParticlePorts = {
    top: { x: 0.5, y: 0.2 },
    right: { x: 0.8, y: 0.5 },
    bottom: { x: 0.5, y: 0.8 },
    left: { x: 0.2, y: 0.5 },
  };
  ports.set(canvas, currentPorts);
  const extremes = {
    left: Infinity,
    top: Infinity,
    right: -Infinity,
    bottom: -Infinity,
  };
  function capturePort(x: number, y: number, intensity = 1) {
    if (x < 2 || y < 2 || x > width - 2 || y > height - 2 || intensity < 0.16)
      return;
    if (x < extremes.left) {
      extremes.left = x;
      currentPorts.left = { x: x / width, y: y / height };
    }
    if (x > extremes.right) {
      extremes.right = x;
      currentPorts.right = { x: x / width, y: y / height };
    }
    if (y < extremes.top) {
      extremes.top = y;
      currentPorts.top = { x: x / width, y: y / height };
    }
    if (y > extremes.bottom) {
      extremes.bottom = y;
      currentPorts.bottom = { x: x / width, y: y / height };
    }
  }

  function localTarget(): ParticleTarget {
    const box = section?.getBoundingClientRect();
    const progress = box
      ? clamp((innerHeight - box.top) / (innerHeight + box.height))
      : 0.5;
    return {
      x: width * 0.5,
      y: height * 0.5,
      width,
      height,
      variant: getVariant(),
      progress,
      opacity: 1,
    };
  }

  function drawCables(progress: number) {
    if (!ctx) return;
    const strands = compact ? 36 : 58;
    const color = "164,215,252";
    const cubic = (t: number, a: number, b: number, c: number, d: number) => {
      const s = 1 - t;
      return (
        s * s * s * a + 3 * s * s * t * b + 3 * s * t * t * c + t * t * t * d
      );
    };
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < strands; i++) {
      const spread = i / (strands - 1) - 0.5;
      const depth = 0.35 + 0.65 * Math.abs(Math.sin(i * 2.37));
      const startX = width * (0.15 + spread * 1.1);
      const startY = height * (1.12 + Math.sin(i * 0.43) * 0.13);
      const firstX = width * (0.81 + spread * 0.19 - progress * 0.12);
      const firstY = height * (0.72 + spread * 0.25);
      const secondX = width * (0.27 + spread * 0.22 + progress * 0.1);
      const secondY = height * (0.46 + spread * 0.16);
      const endX = width * (1.03 + spread * 0.28);
      const endY = height * (-0.12 + spread * 0.7);
      ctx.lineWidth = 0.3 + depth * 0.4;
      ctx.strokeStyle = `rgba(${color},${0.075 + depth * 0.1})`;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.bezierCurveTo(firstX, firstY, secondX, secondY, endX, endY);
      ctx.stroke();
      for (let sample = 1; sample < 20; sample++) {
        const p = sample / 20;
        capturePort(
          cubic(p, startX, firstX, secondX, endX),
          cubic(p, startY, firstY, secondY, endY),
        );
      }
      for (let packet = 0; packet < 2; packet++) {
        const phase =
          (time * (0.035 + depth * 0.025) +
            i * 0.073 +
            packet * 0.5 +
            progress * 0.65) %
          1;
        for (let tail = 11; tail >= 0; tail--) {
          const t = (phase - tail * 0.004 + 1) % 1;
          const x = cubic(t, startX, firstX, secondX, endX);
          const y = cubic(t, startY, firstY, secondY, endY);
          const radius = tail ? 0.35 + depth * 0.45 : 0.9 + depth * 1.1;
          ctx.fillStyle = `rgba(${color},${(1 - tail / 13) * (tail ? 0.21 : 0.8) * depth})`;
          ctx.beginPath();
          ctx.arc(x, y, radius, 0, TAU);
          ctx.fill();
          if (tail === 0 && i % 3 === 0) {
            const glow = ctx.createRadialGradient(x, y, 0, x, y, 8 + depth * 4);
            glow.addColorStop(0, `rgba(${color},.4)`);
            glow.addColorStop(0.25, `rgba(${color},.1)`);
            glow.addColorStop(1, `rgba(${color},0)`);
            ctx.fillStyle = glow;
            ctx.fillRect(x - 12, y - 12, 24, 24);
          }
        }
      }
    }
    ctx.globalCompositeOperation = "source-over";
  }

  type WebPoint = {
    x: number;
    y: number;
    baseX: number;
    baseY: number;
    seed: number;
    edges: number[];
    anchor?: { edge: number; t: number };
  };
  type WebEdge = {
    a: number;
    b: number;
    seed: number;
    breadth: number;
    depth: number;
    samples: Float32Array;
  };
  let webWidth = 0,
    webHeight = 0;
  const webPoints: WebPoint[] = [];
  const webEdges: WebEdge[] = [];
  const webRandom = (n: number) => {
    const value = Math.sin(n * 127.1 + 31.7) * 43758.5453;
    return value - Math.floor(value);
  };
  const webSamples = 18;

  function buildNeuralWeb() {
    webWidth = width;
    webHeight = height;
    webPoints.length = 0;
    webEdges.length = 0;
    const count = Math.round(clamp((width * height) / 6500, 46, 88));
    const columns = Math.max(
      3,
      Math.round(Math.sqrt((count * width) / height)),
    );
    const rows = Math.ceil(count / columns);
    const sites: Array<{ x: number; y: number }> = [];
    for (let i = 0; i < count; i++) {
      sites.push({
        x: (((i % columns) + 0.12 + webRandom(i + 1) * 0.76) / columns) * width,
        y:
          ((Math.floor(i / columns) + 0.08 + webRandom(i + 83) * 0.84) / rows) *
          height,
      });
      if (i % 6 === 0)
        sites.push({
          x:
            sites[sites.length - 1].x +
            (webRandom(i + 171) - 0.5) * width * 0.15,
          y:
            sites[sites.length - 1].y +
            (webRandom(i + 211) - 0.5) * height * 0.08,
        });
    }
    const pointMap = new Map<string, number>();
    const edgeMap = new Map<string, number>();
    const cells: number[][] = [];
    const vertex = (point: { x: number; y: number }) => {
      const key = `${Math.round(point.x * 10)}:${Math.round(point.y * 10)}`;
      const found = pointMap.get(key);
      if (found !== undefined) return found;
      const index = webPoints.length;
      webPoints.push({
        ...point,
        baseX: point.x,
        baseY: point.y,
        seed: webRandom(index + 503),
        edges: [],
      });
      pointMap.set(key, index);
      return index;
    };
    // Cellular boundaries give the web irregular openings, with no trunk or layered graph.
    for (let i = 0; i < sites.length; i++) {
      let polygon = [
        { x: -width * 0.16, y: -height * 0.08 },
        { x: width * 1.16, y: -height * 0.08 },
        { x: width * 1.16, y: height * 1.08 },
        { x: -width * 0.16, y: height * 1.08 },
      ];
      for (let j = 0; j < sites.length && polygon.length; j++) {
        if (i === j) continue;
        const dx = sites[j].x - sites[i].x,
          dy = sites[j].y - sites[i].y;
        const boundary =
          (sites[j].x ** 2 +
            sites[j].y ** 2 -
            sites[i].x ** 2 -
            sites[i].y ** 2) /
          2;
        const clipped: typeof polygon = [];
        for (let k = 0; k < polygon.length; k++) {
          const a = polygon[k],
            b = polygon[(k + 1) % polygon.length];
          const da = dx * a.x + dy * a.y - boundary;
          const db = dx * b.x + dy * b.y - boundary;
          if (da <= 0) clipped.push(a);
          if (da <= 0 !== db <= 0) {
            const t = da / (da - db);
            clipped.push({
              x: a.x + (b.x - a.x) * t,
              y: a.y + (b.y - a.y) * t,
            });
          }
        }
        polygon = clipped;
      }
      const cellEdges: number[] = [];
      for (let k = 0; k < polygon.length; k++) {
        const a = vertex(polygon[k]),
          b = vertex(polygon[(k + 1) % polygon.length]);
        if (a === b) continue;
        const key = a < b ? `${a}:${b}` : `${b}:${a}`;
        const existing = edgeMap.get(key);
        if (existing !== undefined) {
          cellEdges.push(existing);
          continue;
        }
        edgeMap.set(key, webEdges.length);
        const seed = webRandom(a * 7 + b * 13 + 607);
        const edgeIndex = webEdges.length;
        cellEdges.push(edgeIndex);
        webPoints[a].edges.push(edgeIndex);
        webPoints[b].edges.push(edgeIndex);
        webEdges.push({
          a,
          b,
          seed,
          breadth: 1.5 + seed * 4.5,
          depth: 1,
          samples: new Float32Array((webSamples + 1) * 5),
        });
      }
      if (cellEdges.length >= 3) cells.push(cellEdges);
    }
    const graft = (
      fromEdge: number,
      fromT: number,
      toEdge: number,
      toT: number,
      seed: number,
      depth: number,
    ) => {
      const a = webPoints.length;
      for (const anchor of [
        { edge: fromEdge, t: fromT },
        { edge: toEdge, t: toT },
      ]) {
        webPoints.push({
          x: 0,
          y: 0,
          baseX: 0,
          baseY: 0,
          seed,
          edges: [],
          anchor,
        });
      }
      const index = webEdges.length;
      webEdges.push({
        a,
        b: a + 1,
        seed,
        breadth: (0.65 + seed * 1.7) * depth,
        depth,
        samples: new Float32Array((webSamples + 1) * 5),
      });
      return index;
    };
    const smallerBranches: Array<{
      edge: number;
      cell: number[];
      seed: number;
    }> = [];
    for (let i = 0; i < cells.length; i++) {
      const cell = cells[i];
      const branchCount = width < 360 ? 1 : 2;
      for (let branch = 0; branch < branchCount; branch++) {
        const seed = webRandom(i * 37 + branch * 101 + 907);
        const first = Math.floor(seed * cell.length);
        const second =
          (first + 2 + (branch % Math.max(1, cell.length - 2))) % cell.length;
        const edge = graft(
          cell[first],
          0.18 + seed * 0.62,
          cell[second],
          0.2 + webRandom(i + branch + 1231) * 0.6,
          seed,
          0.7,
        );
        smallerBranches.push({ edge, cell, seed });
      }
    }
    // Finer offshoots bud from the smaller branches, keeping the accepted base intact.
    for (let i = 0; i < smallerBranches.length; i += 2) {
      const branch = smallerBranches[i];
      const target =
        branch.cell[Math.floor(webRandom(i + 1559) * branch.cell.length)];
      graft(
        branch.edge,
        0.32 + branch.seed * 0.4,
        target,
        0.15 + webRandom(i + 1787) * 0.7,
        webRandom(i + 1811),
        0.42,
      );
    }
  }

  // Render the accepted web once, then reuse it across three optical depth planes.
  let webLayer: HTMLCanvasElement | undefined;
  let webLayerContext: CanvasRenderingContext2D | null = null;
  const webDepthLayers: Array<{
    resolution: number;
    surface: HTMLCanvasElement;
    context: CanvasRenderingContext2D | null;
  }> = [];
  function drawNeuralNetwork(progress: number) {
    if (!ctx) return;
    if (!webLayer) {
      webLayer = document.createElement("canvas");
      webLayerContext = webLayer.getContext("2d");
      for (const resolution of [0.13, 0.28]) {
        const surface = document.createElement("canvas");
        webDepthLayers.push({
          resolution,
          surface,
          context: surface.getContext("2d"),
        });
      }
    }
    if (!webLayerContext) {
      drawNeuralWeb(progress, ctx);
      return;
    }
    const pixelWidth = Math.max(1, Math.round(width * ratio));
    const pixelHeight = Math.max(1, Math.round(height * ratio));
    if (webLayer.width !== pixelWidth || webLayer.height !== pixelHeight) {
      webLayer.width = pixelWidth;
      webLayer.height = pixelHeight;
      webLayerContext.setTransform(ratio, 0, 0, ratio, 0, 0);
    }
    webLayerContext.clearRect(0, 0, width, height);
    drawNeuralWeb(progress, webLayerContext);
    const parallax = motion.matches ? 0 : progress - 0.5;
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    for (let index = 0; index < webDepthLayers.length; index++) {
      const layer = webDepthLayers[index];
      if (!layer.context) continue;
      const w = Math.max(1, Math.ceil(width * layer.resolution));
      const h = Math.max(1, Math.ceil(height * layer.resolution));
      if (layer.surface.width !== w || layer.surface.height !== h) {
        layer.surface.width = w;
        layer.surface.height = h;
      }
      // Downsampling gives the rear branches soft focus without full-size blur filters.
      layer.context.clearRect(0, 0, w, h);
      layer.context.imageSmoothingEnabled = true;
      layer.context.imageSmoothingQuality = "high";
      layer.context.drawImage(webLayer, 0, 0, w, h);
      ctx.save();
      ctx.globalAlpha = index === 0 ? 0.3 : 0.43;
      ctx.translate(
        width * (index === 0 ? 0.43 + parallax * 0.1 : 0.64 - parallax * 0.06),
        height * (index === 0 ? 0.55 : 0.44),
      );
      ctx.rotate(index === 0 ? -0.09 : 0.13);
      ctx.scale(index === 0 ? -1.32 : 0.92, index === 0 ? 1.22 : 1.04);
      ctx.drawImage(layer.surface, -width * 0.5, -height * 0.5, width, height);
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    ctx.drawImage(webLayer, 0, 0, width, height);
    ctx.restore();
  }

  function drawNeuralWeb(progress: number, ctx: CanvasRenderingContext2D) {
    if (!ctx) return;
    if (webWidth !== width || webHeight !== height) buildNeuralWeb();
    const phase = time * 0.095 + progress * 1.8;
    const color = "167,221,234";
    const scale = clamp(width / 440, 0.65, 1.3);
    for (const point of webPoints) {
      if (point.anchor) continue;
      point.x =
        point.baseX +
        Math.sin(point.baseY * 0.009 + phase) * width * 0.045 +
        Math.sin(point.baseX * 0.02 - phase * 0.7) * width * 0.025;
      point.y =
        point.baseY +
        Math.cos(point.baseX * 0.012 + phase * 0.8) *
          Math.min(18, height * 0.025);
      capturePort(point.x, point.y, 0.4);
    }
    ctx.globalCompositeOperation = "lighter";
    ctx.lineCap = "round";
    for (let index = 0; index < webEdges.length; index++) {
      const edge = webEdges[index],
        a = webPoints[edge.a],
        b = webPoints[edge.b];
      for (const point of [a, b]) {
        if (!point.anchor) continue;
        const position = point.anchor.t * webSamples;
        const sample = Math.floor(position),
          fraction = position - sample;
        const parent = webEdges[point.anchor.edge].samples;
        const k = sample * 5;
        point.x = parent[k] + (parent[k + 5] - parent[k]) * fraction;
        point.y = parent[k + 1] + (parent[k + 6] - parent[k + 1]) * fraction;
      }
      const dx = b.x - a.x,
        dy = b.y - a.y;
      const length = Math.max(1, Math.hypot(dx, dy));
      const bow = (edge.seed - 0.5) * Math.min(75, length * 0.65);
      const nx = -dy / length,
        ny = dx / length;
      const c1x = a.x + dx * 0.3 + nx * bow;
      const c1y = a.y + dy * 0.3 + ny * bow;
      const c2x = a.x + dx * 0.72 - nx * bow * 0.6;
      const c2y = a.y + dy * 0.72 - ny * bow * 0.6;
      const data = edge.samples;
      for (let sample = 0; sample <= webSamples; sample++) {
        const t = sample / webSamples,
          v = 1 - t,
          k = sample * 5;
        data[k] =
          v * v * v * a.x +
          3 * v * v * t * c1x +
          3 * v * t * t * c2x +
          t * t * t * b.x;
        data[k + 1] =
          v * v * v * a.y +
          3 * v * v * t * c1y +
          3 * v * t * t * c2y +
          t * t * t * b.y;
        const tx =
          3 * v * v * (c1x - a.x) +
          6 * v * t * (c2x - c1x) +
          3 * t * t * (b.x - c2x);
        const ty =
          3 * v * v * (c1y - a.y) +
          6 * v * t * (c2y - c1y) +
          3 * t * t * (b.y - c2y);
        const tangentLength = Math.max(0.01, Math.hypot(tx, ty));
        data[k + 2] = -ty / tangentLength;
        data[k + 3] = tx / tangentLength;
        // Wide, softly joined ends taper into wispy membranes, rather than tubes.
        data[k + 4] =
          edge.breadth * scale * (0.35 + Math.abs(t * 2 - 1) ** 2 * 1.6);
      }
      ctx.fillStyle = `rgba(${color},${(0.065 + edge.seed * 0.06) * edge.depth})`;
      ctx.beginPath();
      for (let sample = 0; sample <= webSamples; sample++) {
        const k = sample * 5;
        const x = data[k] + data[k + 2] * data[k + 4],
          y = data[k + 1] + data[k + 3] * data[k + 4];
        if (sample === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      for (let sample = webSamples; sample >= 0; sample--) {
        const k = sample * 5;
        ctx.lineTo(
          data[k] - data[k + 2] * data[k + 4],
          data[k + 1] - data[k + 3] * data[k + 4],
        );
      }
      ctx.closePath();
      ctx.fill();
      // Multiple drifting microfibres create a translucent, tangled surface.
      const strands = edge.depth === 1 ? 8 : edge.depth > 0.5 ? 4 : 3;
      for (let strand = 0; strand < strands; strand++) {
        ctx.strokeStyle = `rgba(${color},${(0.075 + webRandom(index * 7 + strand) * 0.16) * edge.depth})`;
        ctx.lineWidth = strand % 3 === 0 ? 0.65 : 0.32;
        ctx.beginPath();
        for (let sample = 0; sample <= webSamples; sample++) {
          const k = sample * 5,
            t = sample / webSamples;
          const fan = Math.sin(t * Math.PI);
          const offset =
            ((strand / (strands - 1) - 0.5) * (strand < 2 ? 3.2 : 2) +
              Math.sin(t * 11 + strand * 1.7 + phase) * fan * 0.7) *
            data[k + 4];
          const x = data[k] + data[k + 2] * offset,
            y = data[k + 1] + data[k + 3] * offset;
          if (sample === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      // Fine embedded texture replaces visible graph dots and round pulse heads.
      ctx.fillStyle = `rgba(${color},${0.42 * edge.depth})`;
      ctx.beginPath();
      const grains = edge.depth === 1 ? 24 : 9;
      for (let grain = 0; grain < grains; grain++) {
        const sample = Math.floor(
          webRandom(index * 13 + grain * 19) * webSamples,
        );
        const k = sample * 5;
        const offset = (webRandom(index + grain * 37) - 0.5) * data[k + 4] * 2;
        const x = data[k] + data[k + 2] * offset,
          y = data[k + 1] + data[k + 3] * offset;
        const radius = 0.18 + webRandom(index * 3 + grain) * 0.5;
        ctx.moveTo(x + radius, y);
        ctx.arc(x, y, radius, 0, TAU);
      }
      ctx.fill();
      if (index % 4 === 0) {
        const pulse =
          (time * (0.075 + edge.seed * 0.035) +
            edge.seed * 7 +
            progress * 0.8) %
          1;
        const position = pulse * webSamples;
        const sample = Math.floor(position);
        const fraction = position - sample;
        const k = sample * 5;
        const x = data[k] + (data[k + 5] - data[k]) * fraction;
        const y = data[k + 1] + (data[k + 6] - data[k + 1]) * fraction;
        const glow = ctx.createRadialGradient(x, y, 0, x, y, 10);
        glow.addColorStop(0, `rgba(${color},.22)`);
        glow.addColorStop(0.4, `rgba(${color},.06)`);
        glow.addColorStop(1, `rgba(${color},0)`);
        ctx.fillStyle = glow;
        ctx.fillRect(x - 10, y - 10, 20, 20);
        if (edge.depth === 1 && index % 12 === 0) {
          // A few visible signals follow the sampled branch itself, with a short fading wake.
          for (let tail = 3; tail >= 0; tail--) {
            const trail = pulse - tail * 0.014;
            if (trail < 0) continue;
            const position = trail * webSamples;
            const sample = Math.floor(position),
              fraction = position - sample;
            const k = sample * 5;
            const tx = data[k] + (data[k + 5] - data[k]) * fraction;
            const ty = data[k + 1] + (data[k + 6] - data[k + 1]) * fraction;
            const edgeFade = Math.min(1, pulse * 15, (1 - pulse) * 15);
            ctx.fillStyle = `rgba(${color},${(tail === 0 ? 0.92 : 0.22 * (1 - tail / 4)) * edgeFade})`;
            ctx.beginPath();
            ctx.arc(tx, ty, tail === 0 ? 1.3 + edge.seed * 0.4 : 0.65, 0, TAU);
            ctx.fill();
          }
        }
      }
    }
    // Fine cross-fibres fan between adjoining branches, giving junctions a webbed surface.
    ctx.strokeStyle = `rgba(${color},.085)`;
    ctx.lineWidth = 0.32;
    ctx.beginPath();
    for (let pointIndex = 0; pointIndex < webPoints.length; pointIndex++) {
      const point = webPoints[pointIndex];
      for (let pair = 0; pair < point.edges.length; pair++) {
        const first = webEdges[point.edges[pair]];
        const second = webEdges[point.edges[(pair + 1) % point.edges.length]];
        if (first === second) continue;
        for (let strand = 0; strand < 5; strand++) {
          const firstSample =
            first.a === pointIndex ? 2 + strand : webSamples - 2 - strand;
          const secondSample =
            second.a === pointIndex ? 3 + strand : webSamples - 3 - strand;
          const a = firstSample * 5,
            b = secondSample * 5;
          ctx.moveTo(first.samples[a], first.samples[a + 1]);
          ctx.quadraticCurveTo(
            point.x,
            point.y,
            second.samples[b],
            second.samples[b + 1],
          );
        }
      }
    }
    ctx.stroke();
    for (const point of webPoints) {
      const radius = (6 + point.seed * 8) * scale * (point.anchor ? 0.65 : 1);
      const glow = ctx.createRadialGradient(
        point.x,
        point.y,
        0,
        point.x,
        point.y,
        radius,
      );
      glow.addColorStop(
        0,
        `rgba(${color},${(0.1 + point.seed * 0.13) * (point.anchor ? 0.5 : 1)})`,
      );
      glow.addColorStop(0.3, `rgba(${color},.065)`);
      glow.addColorStop(1, `rgba(${color},0)`);
      ctx.fillStyle = glow;
      ctx.fillRect(point.x - radius, point.y - radius, radius * 2, radius * 2);
    }
    ctx.globalCompositeOperation = "source-over";
  }

  function draw() {
    if (!ctx || !width || !height) return;
    const target = localTarget();
    const frozen = motion.matches || isPaused();
    const follow = frozen || !initialized ? 1 : 0.16;
    for (const key of ["x", "y", "width", "height", "opacity"] as const)
      anchor[key] += (target[key] - anchor[key]) * follow;
    ctx.clearRect(0, 0, width, height);
    extremes.left = Infinity;
    extremes.top = Infinity;
    extremes.right = -Infinity;
    extremes.bottom = -Infinity;
    if (anchor.opacity < 0.005) return;
    const progress = motion.matches ? 0.5 : target.progress;
    const t = time * 0.19 + progress * 5.5;
    const scale = Math.min(anchor.width * 0.27, anchor.height * 0.42);
    const mode = target.variant;
    // The about wave keeps its folded surface but fills the full text-column height.
    const fillSection = canvas.dataset.fillSection === "true";
    const scaleX = fillSection ? anchor.width * 0.32 : scale;
    const scaleY = fillSection ? anchor.height * 0.44 : scale;
    const shape =
      mode === "mobius"
        ? 1
        : mode === "wave"
          ? 2
          : clamp((progress - 0.35) * 3.1, 0, 2);
    const morph = frozen || !initialized ? 1 : 0.13;
    const rotation = 0.28 + Math.sin(time * 0.055) * 0.5 + progress * 0.9;
    const cosX = Math.cos(0.46 + pointer.y * 0.08),
      sinX = Math.sin(0.46 + pointer.y * 0.08);
    const cosY = Math.cos(rotation + pointer.x * 0.14),
      sinY = Math.sin(rotation + pointer.x * 0.14);
    const cosZ = Math.cos(-0.28),
      sinZ = Math.sin(-0.28);
    for (const bin of bins) bin.length = 0;

    if (mode === "filaments") {
      drawCables(progress);
      initialized = true;
      return;
    }

    if (mode === "neural") {
      drawNeuralNetwork(progress);
      initialized = true;
      return;
    }

    if (mode === "binary") {
      // Overscan a continuous sheet so depth and horizontal motion cannot open holes.
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const phone = width < 500;
      const cellWidth = phone ? 21 : 22;
      const cellHeight = phone ? 26 : 25;
      const columns = Math.ceil(width / cellWidth) + 6;
      const rows = Math.ceil(height / cellHeight) + 6;
      const travel = progress * width * 0.8;
      const offset = travel % cellWidth;
      const columnShift = Math.floor(travel / cellWidth);
      for (let x = 0; x < columns; x++)
        for (let y = 0; y < rows; y++) {
          const worldColumn = x + columnShift;
          const seed = Math.abs(Math.sin(worldColumn * 127.1 + y * 3.77));
          const cycle = (time / (4 + seed * 3) + seed * 13) % 1;
          const visibility = motion.matches
            ? 1
            : smooth(cycle / 0.15) * smooth((1 - cycle) / 0.15);
          const glyphX =
            (x - 2) * cellWidth - offset + Math.sin(y * 0.2 + t * 0.2) * 3;
          const glyphY =
            (y - 2) * cellHeight + Math.sin(worldColumn * 0.09 + t * 0.16) * 4;
          ctx.font = `${(phone ? 16 : 14) + seed * (phone ? 2 : 3)}px "Fira Code",monospace`;
          ctx.fillStyle = `rgba(185,221,252,${(0.35 + seed * 0.4) * visibility * anchor.opacity})`;
          capturePort(glyphX, glyphY);
          ctx.fillText(
            (worldColumn +
              y +
              Math.floor(time / (1.3 + seed * 1.7) + seed * 17)) %
              2 ===
              0
              ? "1"
              : "0",
            glyphX,
            glyphY,
          );
        }
      initialized = true;
      return;
    }

    for (let i = 0; i < count; i++) {
      const j = i * 3,
        k = i * 4;
      const u = seeds[j] * TAU,
        v = seeds[j + 1] * TAU,
        seed = seeds[j + 2];
      let x: number, y: number, z: number, energy: number;
      if (mode === "network") {
        x = (seeds[j] - 0.5) * 5.1;
        y = (seeds[j + 1] - 0.5) * 2.5;
        const ridge =
          Math.sin(x * 2.5 + Math.sin(y * 2.8 + t)) *
          Math.cos(y * 2.3 - t * 0.4);
        z = ridge * 0.36;
        y += 0.18 * Math.sin(x * 2 + t);
        energy = 0.085 + Math.pow(1 - Math.abs(ridge), 11) * 1.45;
      } else {
        const a = u + t * 0.18;
        const tube = 0.26 + 0.055 * Math.sin(v * 3 + u * 4 + t);
        const radius = 1.06 + 0.32 * Math.cos(3 * a) + tube * Math.cos(v + t);
        x = radius * Math.cos(2 * a);
        y = radius * Math.sin(2 * a);
        z = 0.52 * Math.sin(3 * a) + tube * Math.sin(v + t);
        const w = (seeds[j + 1] - 0.5) * 1.72;
        const s = clamp(shape);
        x += ((1 + w * Math.cos(a * 0.5)) * Math.cos(a) - x) * s;
        y += ((1 + w * Math.cos(a * 0.5)) * Math.sin(a) - y) * s;
        z += (w * Math.sin(a * 0.5) - z) * s;
        const wave = clamp(shape - 1);
        x += ((seeds[j] - 0.5) * 4.2 - x) * wave;
        y +=
          ((seeds[j + 1] - 0.5) * 1.9 + 0.44 * Math.sin(u * 1.4 + t) - y) *
          wave;
        z +=
          (0.65 * Math.sin(v * 1.4 + u * 0.8 + t) +
            0.26 * Math.cos(u * 2 - v) -
            z) *
          wave;
        energy =
          0.23 +
          Math.pow(0.5 + 0.5 * Math.sin(v * 1.7 + u * 1.4 + t), 12) * 1.25;
      }
      positions[j] += (x - positions[j]) * morph;
      positions[j + 1] += (y - positions[j + 1]) * morph;
      positions[j + 2] += (z - positions[j + 2]) * morph;
      x = positions[j];
      y = positions[j + 1];
      z = positions[j + 2];
      const ry = y * cosX - z * sinX,
        rz = y * sinX + z * cosX;
      const rx = x * cosY + rz * sinY;
      z = -x * sinY + rz * cosY;
      x = rx * cosZ - ry * sinZ;
      y = rx * sinZ + ry * cosZ;
      const perspective = 1 / (1 + z * 0.19);
      points[k] =
        anchor.x +
        x * (mode === "network" ? anchor.width * 0.19 : scaleX) * perspective;
      points[k + 1] =
        anchor.y +
        y * (mode === "network" ? anchor.height * 0.4 : scaleY) * perspective;
      points[k + 2] = (0.38 + seed * 0.5) * perspective;
      const depth = clamp(0.68 - z * 0.2, 0.18, 1);
      const alpha = clamp(energy * depth * (0.5 + seed * 0.55), 0.015, 0.94);
      points[k + 3] = alpha;
      capturePort(points[k], points[k + 1], alpha);
      bins[Math.min(11, Math.floor(alpha * 12))].push(k);
    }
    ctx.globalCompositeOperation = "lighter";
    // Batching by luminance keeps tens of thousands of points inexpensive to render.
    for (let bin = 0; bin < bins.length; bin++) {
      ctx.fillStyle = `rgba(175,215,250,${((bin + 1) / 15) * anchor.opacity})`;
      ctx.beginPath();
      for (const k of bins[bin]) {
        const r = points[k + 2];
        ctx.moveTo(points[k] + r, points[k + 1]);
        ctx.arc(points[k], points[k + 1], r, 0, TAU);
      }
      ctx.fill();
    }
    // A sparse soft halo follows only the brightest creases, rather than blurring the entire form.
    ctx.fillStyle = `rgba(190,224,255,${0.025 * anchor.opacity})`;
    ctx.beginPath();
    for (let i = 0; i < count; i += 9) {
      const k = i * 4;
      if (points[k + 3] < 0.5) continue;
      ctx.moveTo(points[k] + 3, points[k + 1]);
      ctx.arc(points[k], points[k + 1], 3, 0, TAU);
    }
    ctx.fill();
    ctx.globalCompositeOperation = "source-over";
    initialized = true;
  }

  function animate(now: number) {
    const elapsed = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
    if (visible && !document.hidden && now - lastRender >= 1000 / 30) {
      if (!motion.matches && !isPaused()) {
        time += elapsed;
        pointer.x += (pointer.targetX - pointer.x) * 0.045;
        pointer.y += (pointer.targetY - pointer.y) * 0.045;
        draw();
      } else if (previousScroll !== scrollY) draw();
      previousScroll = scrollY;
      lastRender = now;
      last = now;
    } else if (!visible || document.hidden) last = now;
    frame = requestAnimationFrame(animate);
  }
  const resize = new ResizeObserver(([entry]) => {
    width = Math.max(1, entry.contentRect.width);
    height = Math.max(1, entry.contentRect.height);
    ratio = canvasRatio(width, height, devicePixelRatio, compact);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    if (visible) draw();
  });
  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) draw();
  });

  const move = (event: PointerEvent) => {
    if (!visible || motion.matches) return;
    const box = canvas.getBoundingClientRect();
    pointer.targetX = clamp((event.clientX - box.left) / width - 0.5, -1, 1);
    pointer.targetY = clamp((event.clientY - box.top) / height - 0.5, -1, 1);
  };
  const onMotion = () => {
    if (visible) draw();
  };
  resize.observe(canvas);
  intersection.observe(canvas);

  motion.addEventListener("change", onMotion);
  window.addEventListener("pointermove", move, { passive: true });
  frame = requestAnimationFrame(animate);
  return {
    redraw: () => {
      if (visible) draw();
    },
    destroy() {
      ports.delete(canvas);
      cancelAnimationFrame(frame);
      resize.disconnect();
      intersection.disconnect();
      if (webLayer) webLayer.width = webLayer.height = 0;
      for (const layer of webDepthLayers)
        layer.surface.width = layer.surface.height = 0;

      motion.removeEventListener("change", onMotion);
      window.removeEventListener("pointermove", move);
    },
  };
}
