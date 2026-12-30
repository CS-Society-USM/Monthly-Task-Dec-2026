import { navigation } from "../data/navigation";
import { playEffect } from "./audio";
import { bindDismissal, lockScroll } from "./dialog";
import { setCurrentSection } from "./navigation";

// Marks history entries that were opened from the desk, so closing can step back to it.
const fromDesk = "mynarcos-from-desk";

/**
 * Turn every section except Home into a window over the desk.
 * The URL hash decides which window is open, so links, Back and direct URLs share one path.
 * Without JavaScript the sections stay in the page as normal content.
 */
export function initSectionWindows(): void {
  const intro = document.querySelector<HTMLDialogElement>("[data-intro]");
  const windows = new Map<string, HTMLDialogElement>();
  let current: HTMLDialogElement | undefined;
  let opener: HTMLElement | undefined;
  let unlockScroll: (() => void) | undefined;

  const hashId = () => location.hash.slice(1);

  function open(id: string, dialog: HTMLDialogElement): void {
    if (opener && !current) history.replaceState(fromDesk, "");
    const previous = current;
    current = dialog;
    previous?.close();
    unlockScroll ??= lockScroll();
    dialog.showModal();
    const body = dialog.querySelector<HTMLElement>(".window-body");
    if (body) {
      body.scrollTop = 0;
      // Focusing the content lets the arrow keys scroll it straight away.
      body.focus({ preventScroll: true });
    }
    setCurrentSection(id);
  }

  function sync(): void {
    if (intro?.open) return;
    const id = hashId();
    const target = windows.get(id);
    if (target === current) return;
    if (target) {
      open(id, target);
      return;
    }
    // Back to the desk also closes a project inspector on top of the window.
    current?.querySelector<HTMLDialogElement>("dialog[open]")?.close();
    current?.close();
  }

  function restoreFocus(): void {
    // A link inside the closed mobile menu cannot take focus, so use the menu button.
    const target = opener?.getClientRects().length
      ? opener
      : opener?.closest("details")?.querySelector<HTMLElement>("summary");
    (target ?? document.getElementById("main-content"))?.focus({ preventScroll: true });
    opener = undefined;
  }

  function onClose(id: string, dialog: HTMLDialogElement): void {
    // Another window has already replaced this one.
    if (current !== dialog) return;
    current = undefined;
    unlockScroll?.();
    unlockScroll = undefined;
    playEffect("dismiss");
    setCurrentSection("home");
    restoreFocus();
    if (hashId() !== id) return;
    if (history.state === fromDesk) history.back();
    else history.replaceState(null, "", location.pathname + location.search);
  }

  for (const { id, path } of navigation) {
    const section = document.getElementById(id);
    const heading = section?.querySelector("h2");
    if (id === "home" || !section || !heading) continue;
    heading.id = id + "-title";

    const dialog = document.createElement("dialog");
    dialog.className = "inspector section-window";
    dialog.id = "window-" + id;
    dialog.setAttribute("aria-labelledby", heading.id);

    const titlebar = document.createElement("div");
    titlebar.className = "dialog-titlebar";
    const label = document.createElement("span");
    label.textContent = path;
    const close = document.createElement("button");
    close.type = "button";
    close.className = "dialog-close";
    close.dataset.windowClose = "";
    close.setAttribute("aria-label", "Close window");
    close.textContent = "×";
    titlebar.append(label, close);

    const body = document.createElement("div");
    body.className = "window-body";
    body.tabIndex = 0;
    body.setAttribute("role", "region");
    body.setAttribute("aria-labelledby", heading.id);

    section.replaceWith(dialog);
    body.append(section);
    dialog.append(titlebar, body);
    bindDismissal(dialog, close);
    dialog.addEventListener("close", () => onClose(id, dialog));
    windows.set(id, dialog);
  }

  document.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest<HTMLAnchorElement>("a[href^='#']");
    if (link && windows.has(link.hash.slice(1))) opener = link;
  });
  window.addEventListener("hashchange", sync);

  // A direct link waits for the boot screen, then for the tape animation behind it.
  const root = document.documentElement;
  intro?.addEventListener("close", () => {
    if (!root.hasAttribute("data-vcr-playing")) {
      sync();
      return;
    }
    const observer = new MutationObserver(() => {
      if (root.hasAttribute("data-vcr-playing")) return;
      observer.disconnect();
      sync();
    });
    observer.observe(root, { attributeFilter: ["data-vcr-playing"] });
  }, { once: true });
}
