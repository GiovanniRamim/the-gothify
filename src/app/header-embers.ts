import { afterNextRender, Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';
import { BAT_FRAMES } from './pixel-background';

/** Canvas with red pixel bats circling the title. */
@Component({
  selector: 'app-header-embers',
  template: `<canvas #canvas aria-hidden="true"></canvas>`,
  styles: `
    :host { position: absolute; inset: 0; z-index: 1; pointer-events: none; }
    canvas { display: block; width: 100%; height: 100%; image-rendering: pixelated; }
  `,
})
export class HeaderEmbers {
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

    const draw = (time: number) => {
      const seconds = time / 1000;
      const width = Math.ceil(canvas.clientWidth / 3);
      const height = Math.ceil(canvas.clientHeight / 3);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      context.clearRect(0, 0, width, height);
      // Bats circle the text, every other one in the opposite direction.
      context.globalAlpha = 1;
      context.fillStyle = '#ff3838';
      for (let index = 0; index < 5; index++) {
        const angle = seconds * (index % 2 ? -0.9 : 0.7) + (index * Math.PI * 2) / 5;
        const x = Math.floor(width / 2 + Math.cos(angle) * (width / 2 - 7) - 5);
        const y = Math.floor(height / 2 + Math.sin(angle) * (height / 2 - 5) - 2);
        BAT_FRAMES[Math.floor(seconds * 6 + index) % 2].forEach((row, dy) => {
          [...row].forEach((cell, dx) => {
            if (cell === 'X') context.fillRect(x + dx, y + dy, 1, 1);
          });
        });
      }
    };

    // With reduced motion, show a single still picture.
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      draw(0);
      return () => {};
    }
    let frame = 0;
    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }
}
