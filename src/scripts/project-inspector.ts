import { playEffect } from "./audio";
import { bindDismissal, lockScroll } from "./dialog";

export function initProjectInspectors(): void {
  document
    .querySelectorAll<HTMLButtonElement>("[data-project-open]")
    .forEach((trigger) => {
      const dialog = document.getElementById(trigger.dataset.projectOpen ?? "");
      if (!(dialog instanceof HTMLDialogElement)) return;
      const closeButton = dialog.querySelector<HTMLButtonElement>("[data-project-close]");
      trigger.hidden = false;
      let unlockScroll: (() => void) | undefined;
      trigger.addEventListener("click", () => {
        if (dialog.open || unlockScroll || trigger.matches(":disabled, [aria-disabled='true']")) return;
        dialog.showModal();
        unlockScroll = lockScroll();
        playEffect("click");
        closeButton?.focus();
      });
      bindDismissal(dialog, closeButton);
      dialog.addEventListener("close", () => {
        if (!unlockScroll) return;
        unlockScroll();
        unlockScroll = undefined;
        // Browser Back closes the window underneath too, which handles focus and sound.
        if (!trigger.getClientRects().length) return;
        trigger.focus({ preventScroll: true });
        playEffect("dismiss");
      });
    });
}
