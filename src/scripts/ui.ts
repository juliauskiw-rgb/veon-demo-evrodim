// Small progressive enhancements. Without this script every section, house and project is still on the page.
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Mobile menu
const burger = document.querySelector<HTMLButtonElement>(".burger");
const menu = document.getElementById("mobile-menu");
if (burger && menu) {
  const setOpen = (open: boolean) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Закрити меню" : "Відкрити меню");
    menu.classList.toggle("is-open", open);
  };
  burger.addEventListener("click", () => setOpen(burger.getAttribute("aria-expanded") !== "true"));
  menu.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && burger.getAttribute("aria-expanded") === "true") { setOpen(false); burger.focus(); }
  });
}

// Ready houses: filter by town
const filterBtns = document.querySelectorAll<HTMLButtonElement>("[data-filter]");
const sheets = document.querySelectorAll<HTMLElement>(".sheet[data-town]");
const applyFilter = (key: string) => {
  filterBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === key)));
  sheets.forEach((s) => {
    const show = key === "all" || s.dataset.town === key;
    s.hidden = !show;
    if (show) s.classList.add("is-visible");
  });
};
filterBtns.forEach((b) => b.addEventListener("click", () => applyFilter(b.dataset.filter || "all")));
document.querySelectorAll<HTMLAnchorElement>("[data-filter-link]").forEach((a) =>
  a.addEventListener("click", () => applyFilter(a.dataset.filterLink || "all")),
);

// Ready houses: photo switch (cross-fade inside a fixed 4:3 stage)
document.querySelectorAll<HTMLElement>("[data-gallery]").forEach((g) => {
  const slides = g.querySelectorAll<HTMLElement>("[data-slide]");
  const thumbs = g.querySelectorAll<HTMLButtonElement>("[data-to]");
  thumbs.forEach((t) =>
    t.addEventListener("click", () => {
      const to = Number(t.dataset.to);
      slides.forEach((s, i) => s.classList.toggle("is-active", i === to));
      thumbs.forEach((b, i) => b.setAttribute("aria-pressed", String(i === to)));
    }),
  );
});

// Hero strip -> house sheet: the code flashes once on arrival
document.querySelectorAll<HTMLAnchorElement>("a[data-house]").forEach((a) =>
  a.addEventListener("click", () => {
    applyFilter("all");
    const sheet = document.getElementById(`house-${a.dataset.house}`);
    if (!sheet || reduce) return;
    sheet.classList.add("is-visible");
    sheet.classList.remove("is-flash");
    window.setTimeout(() => {
      void sheet.offsetWidth;
      sheet.classList.add("is-flash");
      window.setTimeout(() => sheet.classList.remove("is-flash"), 700);
    }, 450);
  }),
);

// Projects: the big picture follows the chosen project
const pickProject = (key: string) => {
  document.querySelectorAll<HTMLElement>("[data-project]").forEach((s) => s.classList.toggle("is-active", s.dataset.project === key));
  document.querySelectorAll<HTMLButtonElement>("[data-pick]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.pick === key)));
};
document.querySelectorAll<HTMLButtonElement>("[data-pick]").forEach((b) => b.addEventListener("click", () => pickProject(b.dataset.pick || "")));

// Projects: 1 / 2 floors tabs (arrow keys move between tabs)
document.querySelectorAll<HTMLElement>("[data-tabs]").forEach((root) => {
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const select = (idx: number, focus = false) => {
    tabs.forEach((t, i) => {
      const on = i === idx;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute("aria-controls") || "");
      panel?.classList.toggle("is-active", on);
      const first = on ? panel?.querySelector<HTMLButtonElement>("[data-pick]") : null;
      if (first?.dataset.pick) pickProject(first.dataset.pick);
    });
    if (focus) tabs[idx].focus();
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        select((i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length, true);
      }
    });
  });
});

// Mobile action bar: shows once the hero has scrolled away
const bar = document.querySelector<HTMLElement>("[data-mbar]");
const hero = document.getElementById("hero");
if (bar && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => bar.classList.toggle("is-shown", !e.isIntersecting), { rootMargin: "-40% 0px 0px 0px" }).observe(hero);
} else if (bar) {
  bar.classList.add("is-shown");
}
