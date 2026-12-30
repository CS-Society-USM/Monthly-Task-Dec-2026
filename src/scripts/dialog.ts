/** Lock page scrolling behind a dialog. Returns a function that restores the previous state. */
export function lockScroll(): () => void {
  const root = document.documentElement;
  const previous = root.style.overflow;
  root.style.overflow = "hidden";
  return () => {
    root.style.overflow = previous;
  };
}

/** Close from the given button or by clicking outside the dialog. Escape is native. */
export function bindDismissal(dialog: HTMLDialogElement, closeButton: Element | null): void {
  closeButton?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    // Clicks inside a nested dialog also bubble here, so only the dialog itself counts.
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      dialog.close();
  });
}
