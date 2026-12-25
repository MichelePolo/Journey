/**
 * Journey Editorial UI — Progressive Enhancement leggero (< 3 KB, zero dipendenze)
 * - Selettore tema Carta / Notte (persistente in localStorage)
 * - Menu di navigazione mobile accessibile
 * - Barra di avanzamento lettura e Scroll-Spy sull'indice del saggio
 * - Wrapping responsive per tabelle Markdown e pulsante Copia sui blocchi codice
 * - Filtro istantaneo per testo e argomento nell'Indice Generale (/blog/)
 */
(function () {
  "use strict";

  const root = document.documentElement;

  // ─── 1. Gestione Tema (Carta / Notte) ─────────────────────────────────────
  function updateThemeButtons(theme) {
    const isDark = theme === "dark";
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(isDark));
      const label = btn.querySelector("[data-theme-label]");
      if (label) {
        label.textContent = isDark ? "Notte" : "Carta";
      }
      const iconSun = btn.querySelector("[data-icon-light]");
      const iconMoon = btn.querySelector("[data-icon-dark]");
      if (iconSun && iconMoon) {
        iconSun.classList.toggle("hidden", isDark);
        iconMoon.classList.toggle("hidden", !isDark);
      }
    });
  }

  const currentTheme = root.getAttribute("data-theme") || "light";
  updateThemeButtons(currentTheme);

  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("journey-theme-v3", next);
      } catch (_) {}
      updateThemeButtons(next);
    });
  });

  // ─── 2. Menu di Navigazione Mobile ────────────────────────────────────────
  const mobileBtn = document.querySelector("[data-mobile-menu-toggle]");
  const mobilePanel = document.querySelector("[data-mobile-menu]");
  if (mobileBtn && mobilePanel) {
    mobileBtn.addEventListener("click", () => {
      const expanded = mobileBtn.getAttribute("aria-expanded") === "true";
      mobileBtn.setAttribute("aria-expanded", String(!expanded));
      mobilePanel.classList.toggle("hidden", expanded);
    });
  }

  // ─── 3. Miglioramenti nella Stanza di Lettura (.article-content) ──────────
  const article = document.querySelector(".article-content");
  if (article) {
    // Racchiude le tabelle in un contenitore scrollabile orizzontalmente
    article.querySelectorAll("table").forEach((table) => {
      if (table.parentElement && table.parentElement.classList.contains("table-scroll-wrapper")) return;
      const wrapper = document.createElement("div");
      wrapper.className = "table-scroll-wrapper";
      table.parentNode.insertBefore(wrapper, table);
      wrapper.appendChild(table);
    });

    // Aggiunge un pulsante discreto "Copia" ai blocchi <pre>
    article.querySelectorAll("pre").forEach((pre) => {
      if (!navigator.clipboard) return;
      const wrapper = document.createElement("div");
      wrapper.className = "code-block-wrapper";
      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(pre);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "code-copy-btn";
      btn.textContent = "Copia";
      btn.setAttribute("aria-label", "Copia codice negli appunti");
      btn.addEventListener("click", () => {
        const code = pre.querySelector("code");
        const text = (code || pre).innerText;
        navigator.clipboard.writeText(text).then(() => {
          btn.textContent = "Copiato";
          setTimeout(() => {
            btn.textContent = "Copia";
          }, 1800);
        });
      });
      wrapper.appendChild(btn);
    });
  }

  // ─── 4. Barra di Avanzamento Lettura & Scroll-Spy TOC ─────────────────────
  const progressBar = document.querySelector(".reading-progress-bar");
  const tocLinks = Array.from(document.querySelectorAll("[data-toc-link]"));

  if (progressBar || tocLinks.length > 0) {
    const headings = tocLinks
      .map((link) => {
        const id = link.getAttribute("href")?.replace(/^#/, "");
        return id ? document.getElementById(id) : null;
      })
      .filter(Boolean);

    let ticking = false;
    function onScroll() {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        if (progressBar && article) {
          const rect = article.getBoundingClientRect();
          const viewport = window.innerHeight;
          const total = Math.max(1, article.offsetHeight - viewport * 0.55);
          const scrolled = Math.min(total, Math.max(0, -rect.top + viewport * 0.2));
          const ratio = Math.min(1, Math.max(0, scrolled / total));
          progressBar.style.setProperty("--scroll-progress", ratio.toFixed(4));
        }

        if (headings.length > 0) {
          let activeId = headings[0].id;
          const threshold = 130;
          for (const h of headings) {
            if (h.getBoundingClientRect().top <= threshold) {
              activeId = h.id;
            } else {
              break;
            }
          }
          tocLinks.forEach((link) => {
            const match = link.getAttribute("href") === `#${activeId}`;
            link.classList.toggle("is-active", match);
          });
        }

        ticking = false;
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ─── 5. Filtro Istantaneo nell'Indice Generale (/blog/) ───────────────────
  const searchInput = document.querySelector("[data-archive-search]");
  const filterButtons = Array.from(document.querySelectorAll("[data-archive-tag]"));
  const archiveItems = Array.from(document.querySelectorAll("[data-archive-item]"));
  const archiveCount = document.querySelector("[data-archive-count]");
  const emptyState = document.querySelector("[data-archive-empty]");
  const yearSections = Array.from(document.querySelectorAll("[data-archive-year]"));

  if ((searchInput || filterButtons.length > 0) && archiveItems.length > 0) {
    let activeTag = "all";

    function applyFilter() {
      const query = (searchInput ? searchInput.value : "").trim().toLowerCase();
      let visibleCount = 0;

      archiveItems.forEach((item) => {
        const text = (item.getAttribute("data-search-text") || "").toLowerCase();
        const tags = (item.getAttribute("data-tags") || "").split(",").filter(Boolean);
        const matchesTag = activeTag === "all" || tags.includes(activeTag);
        const matchesQuery = !query || text.includes(query);
        const visible = matchesTag && matchesQuery;
        item.classList.toggle("hidden", !visible);
        if (visible) visibleCount += 1;
      });

      yearSections.forEach((section) => {
        const hasVisible = section.querySelectorAll("[data-archive-item]:not(.hidden)").length > 0;
        section.classList.toggle("hidden", !hasVisible);
      });

      if (archiveCount) {
        archiveCount.textContent =
          visibleCount === 1 ? "1 saggio in elenco" : `${visibleCount} saggi in elenco`;
      }
      if (emptyState) {
        emptyState.classList.toggle("hidden", visibleCount > 0);
      }
    }

    if (searchInput) {
      searchInput.addEventListener("input", applyFilter);
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTag = btn.getAttribute("data-archive-tag") || "all";
        filterButtons.forEach((b) => {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        applyFilter();
      });
    });
  }
})();
