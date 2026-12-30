/** Mark the open section in the side tabs and the status bar. */
export function setCurrentSection(id: string): void {
  document.querySelectorAll<HTMLAnchorElement>("[data-nav-link]").forEach((link) => {
    if (link.hash === "#" + id) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  document.querySelectorAll("[data-current-path]").forEach((el) => {
    el.textContent = "~/" + id;
  });
}

export function initNavigation(): void {
  const menu = document.querySelector<HTMLDetailsElement>("[data-mobile-menu]");
  const desktop = matchMedia("(min-width: 768px)");
  const syncMenu = () => {
    if (menu) menu.open = desktop.matches;
  };
  syncMenu();
  desktop.addEventListener("change", syncMenu);
  document.querySelectorAll<HTMLAnchorElement>("nav a").forEach((link) =>
    link.addEventListener("click", () => {
      if (menu && !desktop.matches) menu.open = false;
    }),
  );
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu?.open && !desktop.matches) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
  setCurrentSection("home");
}
