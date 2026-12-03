/**
 * The shell every editor panel shares: the preview, the two side panels and the
 * timeline.
 *
 * Each one is a rounded card on the page background, and the gaps between them
 * come from the grid in `video-editor.tsx`. `overflow-hidden` is what makes the
 * rounded corners real: the headers and the timeline lane run edge to edge, and
 * without it their square corners would poke out past the radius.
 *
 * Kept in one place so a fourth panel, or a change to the radius, cannot leave
 * the layout half-converted.
 */
export const editorPanel =
  "bg-card flex min-h-0 min-w-0 flex-col overflow-hidden rounded-lg border";
