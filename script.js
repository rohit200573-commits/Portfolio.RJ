(function () {
  // 1. Theme toggle with automatic system theme detection (live updates + no override stuck)
  const themeToggle = document.getElementById("theme-toggle");
  const root = document.documentElement;
  const mediaQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const storageKey = "portfolio-theme";

  const getSavedTheme = () => {
    try {
      const value = localStorage.getItem(storageKey);
      return value === "dark" || value === "light" ? value : null;
    } catch {
      return null;
    }
  };

  const getSystemTheme = () => (mediaQuery && mediaQuery.matches ? "dark" : "light");

  const applyTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    if (themeToggle) {
      const nextLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      themeToggle.setAttribute("aria-label", nextLabel);
      themeToggle.setAttribute("title", nextLabel);
    }
  };

  applyTheme(getSavedTheme() || getSystemTheme());

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      try {
        // Clear manual override when toggled back to match the system theme
        if (next === getSystemTheme()) {
          localStorage.removeItem(storageKey);
        } else {
          localStorage.setItem(storageKey, next);
        }
      } catch {
        // Ignore storage errors (e.g. private browsing restrictions)
      }
    });
  }

  if (mediaQuery) {
    const handleSystemChange = (event) => {
      if (!getSavedTheme()) {
        applyTheme(event.matches ? "dark" : "light");
      }
    };
    if (typeof mediaQuery.addEventListener === "function") {
      mediaQuery.addEventListener("change", handleSystemChange);
    } else if (typeof mediaQuery.addListener === "function") {
      mediaQuery.addListener(handleSystemChange);
    }
  }

  // 2. Mobile navigation menu
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
      });
    });
  }

  // 3. Project category filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-pressed", String(isActive));
      });

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const show = filter === "all" || category === filter;
        card.classList.toggle("hidden", !show);
      });
    });
  });

  // 4. Badges & certificates issuer filter
  const badgeFilterButtons = document.querySelectorAll(".badge-filter-btn");
  const badgeCards = document.querySelectorAll(".badge-card");
  const certCards = document.querySelectorAll(".cert-card");
  const digitalBadgesGroup = document.getElementById("digital-badges-group");
  const certificatesGroup = document.getElementById("certificates-group");

  badgeFilterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-badge-filter");

      badgeFilterButtons.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-pressed", String(isActive));
      });

      let visibleBadges = 0;
      badgeCards.forEach((card) => {
        const show = filter === "all" || card.getAttribute("data-issuer") === filter;
        card.classList.toggle("hidden", !show);
        if (show) visibleBadges += 1;
      });

      let visibleCerts = 0;
      certCards.forEach((card) => {
        const show = filter === "all" || card.getAttribute("data-issuer") === filter;
        card.classList.toggle("hidden", !show);
        if (show) visibleCerts += 1;
      });

      if (digitalBadgesGroup) {
        digitalBadgesGroup.classList.toggle("hidden", visibleBadges === 0);
      }
      if (certificatesGroup) {
        certificatesGroup.classList.toggle("hidden", visibleCerts === 0);
      }
    });
  });

  // 5. Highlight active section link on scroll
  const sections = document.querySelectorAll("main section[id]");
  const sectionNavLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  if ("IntersectionObserver" in window && sections.length && sectionNavLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            sectionNavLinks.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  // 5. Dynamic copyright year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
