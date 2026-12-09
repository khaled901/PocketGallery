// src/utils/bottomBar.ts
// The adaptive rule for bars at the bottom of a screen (design/DESIGN_NOTES.md):
// if a bar would fill more than a third of the screen, it scrolls with the content instead.
// This happens at the largest font sizes, so the content never gets squeezed out.

export function shouldScrollWithContent(barHeight: number, windowHeight: number): boolean {
  return windowHeight > 0 && barHeight > windowHeight / 3;
}
