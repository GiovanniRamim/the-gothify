import { afterNextRender, Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';

/** Size of one art pixel, in screen pixels. */
const PIXEL = 4;
export const BAT_FRAMES = [
  ['X.........X', 'XX..X.X..XX', 'XXXXXXXXXXX', '.X..XXX..X.', '.....X.....'],
  ['...........', '....X.X....', '..XXXXXXX..', '.XXXXXXXXX.', 'XX...X...XX'],
];

/** Full-page canvas with twinkling stars and flying bats in pixel art. */
@Component({
  selector: 'app-pixel-background',
  template: `<canvas #canvas aria-hidden="true"></canvas>`,
  styles: `
    canvas { position: fixed; inset: 0; width: 100vw; height: 100vh; z-index: -1; pointer-events: none; image-rendering: pixelated; }
  `,
})
export class PixelBackground {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(this.start()));
  }

  /** Starts the animation and returns the function that stops it. */
  private start(): () => void {
    const canvas = this.canvas().nativeElement;
    const context = canvas.getContext('2d');
    if (!context) return () => {};

    const stars = Array.from({ length: 120 }, () => ({ x: Math.random(), y: Math.random(), phase: Math.random() * 6 }));
    const bats = Array.from({ length: 7 }, () => ({ x: Math.random(), y: Math.random(), speed: 8 + Math.random() * 14 }));
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    const draw = (time: number) => {
      const seconds = time / 1000;
      const width = Math.ceil(innerWidth / PIXEL);
      const height = Math.ceil(innerHeight / PIXEL);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      context.clearRect(0, 0, width, height);

      context.fillStyle = '#fff';
      for (const star of stars) {
        context.globalAlpha = 0.2 + 0.6 * Math.abs(Math.sin(seconds + star.phase));
        context.fillRect(Math.floor(star.x * width), Math.floor(star.y * height), 1, 1);
      }

      context.globalAlpha = 1;
      context.fillStyle = '#d92d2d';
      bats.forEach((bat, index) => {
        const x = Math.floor((bat.x * width + seconds * bat.speed) % (width + 22)) - 11;
        const y = Math.floor(bat.y * height + Math.sin(seconds * 2 + index) * 6);
        BAT_FRAMES[Math.floor(seconds * 6 + index) % 2].forEach((row, dy) => {
          [...row].forEach((cell, dx) => {
            if (cell === 'X') context.fillRect(x + dx, y + dy, 1, 1);
          });
        });
      });
    };

    let frame = 0;
    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };
    // With reduced motion, show a single still picture.
    if (still) draw(0);
    else frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }
}
