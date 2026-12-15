(function () {
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");

  if (toggle && header && nav) {
    toggle.addEventListener("click", function () {
      const open = header.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.textContent = open ? "Close" : "Menu";
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        header.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "Menu";
      }
    });
  }

  const tabs = Array.from(document.querySelectorAll("[data-portfolio]"));
  const panels = Array.from(document.querySelectorAll("[data-portfolio-panel]"));

  function activate(name) {
    tabs.forEach(function (tab) {
      const on = tab.getAttribute("data-portfolio") === name;
      tab.setAttribute("aria-selected", on ? "true" : "false");
    });
    panels.forEach(function (panel) {
      panel.classList.toggle("is-active", panel.getAttribute("data-portfolio-panel") === name);
    });
    document.querySelectorAll("[data-portfolio-link]").forEach(function (link) {
      if (link.getAttribute("data-portfolio-link") === name) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function openPortfolio(name, shouldScroll) {
    activate(name);
    const next = "#" + name;
    if (location.hash !== next) history.pushState(null, "", next);
    if (shouldScroll) {
      const work = document.getElementById("work");
      if (work) work.scrollIntoView({ behavior: "smooth" });
    }
  }

  if (tabs.length && panels.length) {
    tabs.forEach(function (tab, index) {
      tab.addEventListener("click", function () {
        openPortfolio(tab.getAttribute("data-portfolio"), false);
      });

      tab.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        const direction = event.key === "ArrowRight" ? 1 : -1;
        const next = tabs[(index + direction + tabs.length) % tabs.length];
        next.focus();
        openPortfolio(next.getAttribute("data-portfolio"), false);
      });
    });

    document.querySelectorAll("[data-portfolio-link]").forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        openPortfolio(link.getAttribute("data-portfolio-link"), true);
      });
    });

    window.addEventListener("popstate", function () {
      const name = location.hash.slice(1);
      if (name === "design" || name === "architecture") {
        activate(name);
      }
    });

    const initial = location.hash.slice(1);
    if (initial === "design") {
      activate("design");
    } else {
      activate("architecture");
    }
    if (initial === "design" || initial === "architecture") {
      requestAnimationFrame(function () {
        const work = document.getElementById("work");
        if (work) work.scrollIntoView();
      });
    }
  }

  const shots = Array.from(document.querySelectorAll(".zoom"));
  const dialog = document.querySelector(".lightbox");
  if (!shots.length || !dialog) return;

  const image = dialog.querySelector("img");
  const caption = dialog.querySelector("figcaption");
  const prev = dialog.querySelector(".lightbox-prev");
  const next = dialog.querySelector(".lightbox-next");
  let index = 0;

  function show(i) {
    index = (i + shots.length) % shots.length;
    const source = shots[index].querySelector("img");
    const figure = shots[index].closest("figure");
    const note = figure ? figure.querySelector("figcaption") : null;
    image.src = source.currentSrc || source.src;
    image.alt = source.alt;
    caption.textContent = note ? note.textContent.trim() : "";
    caption.hidden = caption.textContent.length === 0;
    const only = shots.length < 2;
    prev.hidden = only;
    next.hidden = only;
  }

  shots.forEach(function (shot, i) {
    shot.addEventListener("click", function () {
      show(i);
      dialog.showModal();
    });
  });

  dialog.querySelector(".lightbox-close").addEventListener("click", function () {
    dialog.close();
  });

  prev.addEventListener("click", function () {
    show(index - 1);
  });

  next.addEventListener("click", function () {
    show(index + 1);
  });

  dialog.addEventListener("click", function (event) {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", function () {
    image.removeAttribute("src");
  });

  document.addEventListener("keydown", function (event) {
    if (!dialog.open) return;
    if (event.key === "ArrowRight") show(index + 1);
    if (event.key === "ArrowLeft") show(index - 1);
  });
})();
