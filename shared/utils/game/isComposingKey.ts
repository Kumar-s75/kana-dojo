// Safari can clear isComposing before the final IME confirmation keydown.
export const isComposingKey = (event: KeyboardEvent): boolean =>
  event.isComposing || event.keyCode === 229;
