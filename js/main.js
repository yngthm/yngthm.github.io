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
