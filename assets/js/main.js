(() => {
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  const toggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#site-nav");

  if (toggle && navigation) {
    const closeMenu = (restoreFocus = false) => {
      navigation.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open navigation");
      if (restoreFocus) toggle.focus();
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeMenu();
      } else {
        navigation.classList.add("open");
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close navigation");
        navigation.querySelector("a")?.focus();
      }
    });

    navigation.addEventListener("click", event => {
      if (event.target instanceof Element && event.target.closest("a")) closeMenu();
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") closeMenu(true);
    });

    window.addEventListener("resize", () => {
      if (window.matchMedia("(min-width: 701px)").matches) closeMenu();
    });
  }

  const notice = document.querySelector("#cookie-notice");
  const closeNotice = document.querySelector("[data-cookie-close]");
  const openNotice = document.querySelector("[data-cookie-open]");
  const preferenceKey = "graisix-essential-cookie-choice";

  if (notice) {
    try {
      if (localStorage.getItem(preferenceKey) !== "essential-only") notice.hidden = false;
    } catch {
      notice.hidden = false;
    }

    closeNotice?.addEventListener("click", () => {
      try {
        localStorage.setItem(preferenceKey, "essential-only");
      } catch {
        // The notice still closes for this page view when storage is unavailable.
      }
      notice.hidden = true;
      openNotice?.focus();
    });

    openNotice?.addEventListener("click", () => {
      notice.hidden = false;
      closeNotice?.focus();
    });
  }
})();

