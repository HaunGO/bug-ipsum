/**
 * Builds public/images/hero/NNN.webp: each catalog photo on a transparent canvas, with the insect
 * fully opaque and its background fading out so the page paper shows through.
 *
 * 1. Subject masks (macOS Vision):  swift scripts/hero-plates/mask.swift <maskDir> public/images/bugs/only/*.jpg
 * 2. Plates:                        node scripts/hero-plates/build.mjs <maskDir> [index ...]
 * 3. Mobile plates:                 node scripts/hero-plates/build.mjs <maskDir> --mobile [index ...]
 */
import fs from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const args = process.argv.slice(2)
const MOBILE = args.includes('--mobile')
const [maskDir, ...only] = args.filter((a) => a !== '--mobile')
const W = MOBILE ? 1080 : 1800
const H = MOBILE ? 1080 : 1216
const LOW = 8
// Where the insect sits on the canvas, as fractions: clear of the headline and the specimen card.
const BOX = { cx: 0.35, cy: 0.52, w: 0.55, h: 0.88 }
// On phones the insect fills the frame.
const MOBILE_BOX = { cx: 0.5, cy: 0.51, w: 0.94, h: 0.92 }
const OUT = MOBILE ? 'public/images/hero/mobile' : 'public/images/hero'

// Background dissolve. `start`/`end` set where the photo fades in (lower shows more of it);
// `top` is how far it fades in from the top edge; `edge` softens the photo's own borders;
// `color` scales background saturation. The insect is untouched by all of these.
const FADE = { start: 0.28, end: 0.74, top: 0.2, edge: 160, color: 1.15 }

// Per-photo adjustments. `box` overrides BOX; `recover` lists corridors (polylines in photo fractions)
// where thin legs or antennae that Vision missed are picked up by their contrast with the background.
const OVERRIDES = {
  0: {
    box: { cx: 0.33, cy: 0.6, w: 0.5, h: 0.74 },
    recover: [
      { r: 0.016, path: [[0.228, 0], [0.272, 0.046], [0.36, 0.178], [0.43, 0.31], [0.455, 0.335]] },
      { r: 0.014, path: [[0.305, 0.3], [0.37, 0.232], [0.385, 0.24], [0.425, 0.31]] },
    ],
  },
  1: { box: { cx: 0.33, cy: 0.54, w: 0.4, h: 0.76 } },
  2: { box: { cx: 0.3, cy: 0.55, w: 0.42, h: 0.76 } },
  12: { box: { cx: 0.355, cy: 0.57, w: 0.34, h: 0.68 }, tone: { saturation: 1.15, brightness: 0.95 } },
}

const files = [...fs.readFileSync('src/lib/bug-images.ts', 'utf8').matchAll(/'([^']+\.jpg)'/g)].map((m) => m[1])
const clamp = (v) => Math.min(1, Math.max(0, v))
const smooth = (a, b, v) => {
  const t = clamp((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}

function boxBlur(src, w, h, r) {
  let a = Float32Array.from(src)
  let b = new Float32Array(w * h)
  for (let pass = 0; pass < 3; pass++) {
    for (const horizontal of [true, false]) {
      const [n, m, step, line] = horizontal ? [h, w, 1, w] : [w, h, w, 1]
      for (let i = 0; i < n; i++) {
        let sum = 0
        const at = (j) => a[i * line + Math.min(m - 1, Math.max(0, j)) * step]
        for (let j = -r; j <= r; j++) sum += at(j)
        for (let j = 0; j < m; j++) {
          b[i * line + j * step] = sum / (2 * r + 1)
          sum += at(j + r + 1) - at(j - r)
        }
      }
      ;[a, b] = [b, a]
    }
  }
  return a
}

// Smooth value noise so the photo dissolves unevenly instead of along a straight gradient.
function noise(x, y) {
  const n = (i, j) => {
    const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453
    return s - Math.floor(s)
  }
  const oct = (fx, fy) => {
    const i = Math.floor(fx), j = Math.floor(fy)
    const u = smooth(0, 1, fx - i), v = smooth(0, 1, fy - j)
    return (n(i, j) * (1 - u) + n(i + 1, j) * u) * (1 - v) + (n(i, j + 1) * (1 - u) + n(i + 1, j + 1) * u) * v
  }
  return oct(x * 5, y * 4) * 0.65 + oct(x * 11, y * 8) * 0.35 - 0.5
}

async function recoverLimbs(photo, maskFile, corridors) {
  const { data: rgb, info } = await sharp(photo).raw().toBuffer({ resolveWithObject: true })
  const { width: w, height: h } = info
  const mask = await sharp(maskFile).resize(w, h, { fit: 'fill' }).greyscale().raw().toBuffer()
  for (const { r, path: pts } of corridors) {
    const P = pts.map(([x, y]) => [x * w, y * h])
    const R = r * w
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1])
    const x0 = Math.max(0, Math.floor(Math.min(...xs) - R)), x1 = Math.min(w - 1, Math.ceil(Math.max(...xs) + R))
    const y0 = Math.max(0, Math.floor(Math.min(...ys) - R)), y1 = Math.min(h - 1, Math.ceil(Math.max(...ys) + R))
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        let d = Infinity
        for (let k = 1; k < P.length; k++) {
          const [ax, ay] = P[k - 1], [bx, by] = P[k]
          const t = clamp(((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2))
          d = Math.min(d, Math.hypot(x - ax - t * (bx - ax), y - ay - t * (by - ay)))
        }
        if (d > R) continue
        const i = y * w + x
        const [cr, cg, cb] = [rgb[i * 3], rgb[i * 3 + 1], rgb[i * 3 + 2]]
        const dark = smooth(205, 165, (cr + cg + cb) / 3)
        const warm = smooth(-4, 14, cr - cb)
        const v = Math.round(255 * dark * Math.max(warm, smooth(150, 120, (cr + cg + cb) / 3)) * smooth(R, R * 0.75, d))
        if (v > mask[i]) mask[i] = v
      }
    }
  }
  return sharp(mask, { raw: { width: w, height: h, channels: 1 } }).png().toBuffer()
}

async function build(index) {
  const file = files[index]
  const tweak = OVERRIDES[index] ?? {}
  const box = MOBILE ? MOBILE_BOX : { ...BOX, ...tweak.box }
  let photo = sharp(path.join('public/images/bugs/only', file)).rotate()
  if (tweak.tone) photo = photo.modulate(tweak.tone)
  const { data: probe, info } = await photo.clone().removeAlpha().toBuffer({ resolveWithObject: true })
  let maskFile = path.join(maskDir, file.replace(/\.jpg$/, '.png'))
  if (tweak.recover) maskFile = await recoverLimbs(probe, maskFile, tweak.recover)
  const small = await sharp(maskFile).resize(400).greyscale().raw().toBuffer({ resolveWithObject: true })
  let x0 = 1, y0 = 1, x1 = 0, y1 = 0
  for (let y = 0; y < small.info.height; y++) {
    for (let x = 0; x < small.info.width; x++) {
      if (small.data[y * small.info.width + x] < 128) continue
      x0 = Math.min(x0, x / small.info.width); x1 = Math.max(x1, x / small.info.width)
      y0 = Math.min(y0, y / small.info.height); y1 = Math.max(y1, y / small.info.height)
    }
  }
  const scale = Math.min((box.w * W) / ((x1 - x0) * info.width), (box.h * H) / ((y1 - y0) * info.height))
  const pw = Math.round(info.width * scale), ph = Math.round(info.height * scale)
  const ox = Math.round(box.cx * W - ((x0 + x1) / 2) * pw), oy = Math.round(box.cy * H - ((y0 + y1) / 2) * ph)

  const place = async (img, channels) => {
    const raw = await img.resize(pw, ph, { fit: 'fill' }).raw().toBuffer()
    const out = new Uint8Array(W * H * channels)
    for (let y = Math.max(0, oy); y < Math.min(H, oy + ph); y++) {
      for (let x = Math.max(0, ox); x < Math.min(W, ox + pw); x++) {
        for (let c = 0; c < channels; c++) out[(y * W + x) * channels + c] = raw[((y - oy) * pw + x - ox) * channels + c]
      }
    }
    return out
  }
  const rgb = await place(sharp(probe).toColourspace('srgb'), 3)
  const mask = await place(sharp(maskFile).greyscale(), 1)

  // Distance inside the photo, 0 at its edge. Edges beyond the canvas never fade.
  const inside = (x, y, reach) => smooth(0, reach, Math.min(x - ox, ox + pw - 1 - x, y - oy, oy + ph - 1 - y))

  // Bokeh: the background without the insect, heavily blurred and spread past the photo's edges.
  const lw = W / LOW, lh = H / LOW
  const weight = new Float32Array(lw * lh)
  const low = [0, 1, 2].map(() => new Float32Array(lw * lh))
  for (let y = 0; y < lh; y++) {
    for (let x = 0; x < lw; x++) {
      const X = x * LOW + 4, Y = y * LOW + 4
      if (X < ox || X >= ox + pw || Y < oy || Y >= oy + ph) continue
      const w = mask[Y * W + X] > 8 ? 0 : 1
      weight[y * lw + x] = w
      for (let c = 0; c < 3; c++) low[c][y * lw + x] = rgb[(Y * W + X) * 3 + c] * w
    }
  }
  const bokeh = [0, 1, 2].map(() => new Float32Array(lw * lh))
  const filled = new Uint8Array(lw * lh)
  for (const r of [7, 18, 45, 110]) {
    const bw = boxBlur(weight, lw, lh, r)
    const bc = low.map((ch) => boxBlur(ch, lw, lh, r))
    for (let i = 0; i < lw * lh; i++) {
      if (filled[i] || bw[i] < 0.08) continue
      for (let c = 0; c < 3; c++) bokeh[c][i] = bc[c][i] / bw[i]
      filled[i] = 1
    }
  }
  // Anything the blur could not reach takes the average background colour.
  const mean = [0, 1, 2].map((c) => low[c].reduce((t, v) => t + v, 0) / Math.max(1, weight.reduce((t, v) => t + v, 0)))
  for (let i = 0; i < lw * lh; i++) if (!filled[i]) for (let c = 0; c < 3; c++) bokeh[c][i] = mean[c]
  const softened = bokeh.map((ch) => boxBlur(ch, lw, lh, 5))
  const lowRgb = Buffer.alloc(lw * lh * 3)
  for (let i = 0; i < lw * lh; i++) for (let c = 0; c < 3; c++) lowRgb[i * 3 + c] = softened[c][i]
  const far = await sharp(lowRgb, { raw: { width: lw, height: lh, channels: 3 } }).resize(W, H, { kernel: 'cubic', fit: 'fill' }).raw().toBuffer()

  const out = Buffer.alloc(W * H * 4)
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x, u = x / W, v = y / H
      const m = clamp((mask[i] / 255 - 0.2) / 0.6)
      const sharpness = Math.max(inside(x, y, FADE.edge), 0)
      const n = noise(u, v)
      const reach = u * 1.05 + v * 0.42 + n * 0.22
      const veil = MOBILE
        ? smooth(0, 0.36, v + u * 0.08 + n * 0.16)
        : smooth(FADE.start, FADE.end, reach) * smooth(-0.02, FADE.top, v + u * 0.12 + n * 0.1) * smooth(0, 0.18, u + n * 0.06)
      const subject = m * inside(x, y, 60)
      out[i * 4 + 3] = Math.round(255 * (subject + (1 - subject) * veil))
      const near = [0, 1, 2].map((c) => rgb[i * 3 + c] * sharpness + far[i * 3 + c] * (1 - sharpness))
      const grey = near[0] * 0.299 + near[1] * 0.587 + near[2] * 0.114
      for (let c = 0; c < 3; c++) {
        const bg = Math.min(255, Math.max(0, grey + (near[c] - grey) * FADE.color))
        out[i * 4 + c] = Math.round(rgb[i * 3 + c] * subject + bg * (1 - subject))
      }
    }
  }
  fs.mkdirSync(OUT, { recursive: true })
  const target = path.join(OUT, `${String(index).padStart(3, '0')}.webp`)
  await sharp(out, { raw: { width: W, height: H, channels: 4 } }).webp({ quality: 82, alphaQuality: 90 }).toFile(target)
  console.log(target, Math.round(fs.statSync(target).size / 1024) + 'k')
}

for (const index of only.length ? only.map(Number) : files.keys()) await build(index)
