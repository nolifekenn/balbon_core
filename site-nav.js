(function () {
  function syncNavState() {
    const nav = document.querySelector(".site-nav");
    if (!nav) return;

    const scrollableDistance =
      document.documentElement.scrollHeight - window.innerHeight;
    const midpoint = scrollableDistance * 0.5;

    nav.classList.toggle(
      "is-scrolled",
      scrollableDistance > 0 && window.scrollY >= midpoint
    );
  }

  function markActiveLink() {
    const currentPage =
      window.location.pathname.split("/").pop() || "index.html";

    document.querySelectorAll(".site-nav-link").forEach((link) => {
      const targetPage = link.getAttribute("href");
      const isActive = targetPage === currentPage;

      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    markActiveLink();
    syncNavState();
  });

  let ticking = false;

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;

      window.requestAnimationFrame(() => {
        syncNavState();
        ticking = false;
      });

      ticking = true;
    },
    { passive: true }
  );

  window.addEventListener("resize", syncNavState);
})();
