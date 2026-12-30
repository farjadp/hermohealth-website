// Each centreline follows a fold of the outer ear, in an 800-unit artboard.
const folds: [string, number][] = [
  [
    "M226 424 C195 380 207 328 200 275 C177 135 284 57 423 72 C558 84 631 198 595 348 C570 462 491 512 468 611 C442 729 329 771 279 658 C256 606 288 580 255 545",
    23,
  ],
  [
    "M218 360 C240 298 181 223 282 149 C385 76 543 132 557 250 C575 374 479 458 437 561 C401 648 353 692 301 623",
    15,
  ],
  [
    "M263 346 C232 257 267 176 360 159 C478 136 536 222 513 328 C494 405 443 412 426 500 C414 566 377 602 328 583",
    10,
  ],
  [
    "M308 521 C382 590 434 492 416 434 C403 392 361 365 366 319 C372 257 424 249 446 188",
    21,
  ],
  ["M390 385 C346 338 320 287 327 214", 14],
  [
    "M208 302 C221 388 281 317 341 370 C398 420 381 496 322 491 C289 488 295 525 270 539",
    16,
  ],
  [
    "M253 548 C220 516 238 492 225 466 C209 422 278 405 291 453 C302 489 266 483 280 511",
    14,
  ],
  ["M248 405 C278 363 344 388 342 432 C341 460 311 469 314 450", 9],
  ["M340 296 Q395 155 467 195 Q541 263 438 371", 9],
  ["M276 569 C323 626 374 611 411 569 C397 677 314 731 282 628", 18],
];

function sampleFolds() {
  return folds.map(([d, width]) => {
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute("d", d);
    const length = path.getTotalLength();
    const count = Math.ceil(length / 3);
    return Array.from({ length: count + 1 }, (_, i) => {
      const u = i / count;
      const point = path.getPointAtLength(u * length);
      const before = path.getPointAtLength(u * length - 1);
      const after = path.getPointAtLength(u * length + 1);
      const angle = Math.atan2(after.y - before.y, after.x - before.x);
      const w = width * (0.2 + 0.8 * Math.sin(Math.PI * u) ** 0.48);
      return {
        x: point.x - 400,
        y: point.y - 400,
        nx: -Math.sin(angle) * w,
        ny: Math.cos(angle) * w,
        u,
      };
    });
  });
}

let contours: ReturnType<typeof sampleFolds> | undefined;

export function drawEar(
  ctx: CanvasRenderingContext2D,
  time: number,
  tilt: number,
  random: () => number,
  /** 0: a loose cloud, 1: the finished ear. */
  form = 1,
  strands = 46,
) {
  contours ??= sampleFolds();
  const loose = (1 - form) ** 2;
  const turn = tilt + 0.11 * Math.sin(time);
  ctx.save();
  ctx.rotate(0.08);
  ctx.scale(1.04 * Math.cos(turn), 0.94);
  for (const [index, points] of contours.entries()) {
    for (let strand = 0; strand < strands; strand++) {
      const phase = (strand * 2 * Math.PI) / strands;
      const dust = strand % 3 === 0;
      const spread = dust ? 1 + random() * 1.8 : 1;
      ctx.beginPath();
      for (const { x, y, nx, ny, u } of points) {
        const a = phase + u * 9 + time + index;
        const depth = Math.sin(a);
        const offset =
          spread * (Math.cos(a) + 0.22 * Math.sin(19 * u + time + phase * 2));
        const swirl = strand * 0.7 + index * 1.9 + u * 5;
        const px =
          x + loose * 380 * Math.cos(swirl) + nx * offset + turn * (depth * 26 + Math.sin(u * 5 + index) * 58);
        const py =
          y + loose * 300 * Math.sin(swirl * 1.3) + ny * offset + depth * 5;
        if (dust) {
          const size = random() * 2 + 0.7;
          ctx.rect(
            px + (random() - 0.5) * 24,
            py + (random() - 0.5) * 24,
            size,
            size,
          );
        } else ctx.lineTo(px, py);
      }
      ctx.globalAlpha = dust ? 0.31 : 0.19 + random() * 0.19;
      ctx.lineWidth = 0.55 + random() * 0.6;
      if (dust) ctx.fill();
      else ctx.stroke();
    }
  }
  ctx.restore();
  // A silent ribbon trails away from the ear.
  const fade = ctx.createLinearGradient(-390, 0, -115, 0);
  fade.addColorStop(0, "transparent");
  fade.addColorStop(0.6, "#67dccc");
  fade.addColorStop(1, "transparent");
  ctx.strokeStyle = fade;
  ctx.globalAlpha = 0.48;
  for (let i = 0; i < 22; i++) {
    const k = i * 3 + 18 * Math.sin(time + i * 0.05);
    ctx.beginPath();
    ctx.moveTo(-400, 70);
    ctx.bezierCurveTo(-310, -80 + k, -290, 200 - k, -215, 78);
    ctx.quadraticCurveTo(-172, 15 + k, -110, 60);
    ctx.stroke();
  }
}
