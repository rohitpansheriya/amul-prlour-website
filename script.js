/**
 * Amul Parlour — Interactive Storefront Script
 */

let revealObserver = null;

document.addEventListener("DOMContentLoaded", () => {
  initScrollReveal();
  renderMenuCards("all");
  initImageShimmer();
  setupCategoryFilters();
  setupMobileNav();
  updateOpenStatusBadge();
});

const WHATSAPP_NUMBER = "918866390389";

/**
 * Render menu product cards from MENU_CATEGORIES (defined in menu-data.js)
 */
function renderMenuCards(activeFilter) {
  const grid = document.getElementById("menu-grid");
  if (!grid || typeof MENU_CATEGORIES === "undefined") return;

  const filtered =
    activeFilter === "all"
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((cat) => cat.filterGroup === activeFilter);

  grid.innerHTML = filtered
    .map((category) => {
      const itemsHtml = category.items
        .map(
          (item) => `
          <li>
            <span class="item-name">${escapeHtml(item.name)}</span>
            <span class="item-price">${escapeHtml(item.price)}</span>
          </li>`
        )
        .join("");

      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
        category.whatsappText
      )}`;

      return `
        <article class="menu-card reveal" data-category="${escapeHtml(category.filterGroup)}">
          <div class="menu-card-media">
            <img src="${escapeHtml(category.image)}" alt="${escapeHtml(category.imageAlt)}" loading="lazy" />
            <span class="menu-card-badge">${escapeHtml(category.badge)}</span>
          </div>
          <div class="menu-card-body">
            <h3 class="menu-card-title">${escapeHtml(category.title)}</h3>
            <p class="menu-card-desc">${escapeHtml(category.description)}</p>
            <ul class="menu-items-list">
              ${itemsHtml}
            </ul>
            <div class="menu-card-footer">
              <a class="menu-order-link" href="${waUrl}" target="_blank" rel="noopener noreferrer">
                <span>Order on WhatsApp</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
                </svg>
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  initImageShimmer(grid);
  observeRevealElements(grid.querySelectorAll(".reveal"));
}

/**
 * Shimmer skeleton until images finish loading
 */
function initImageShimmer(scope = document) {
  const images = scope.querySelectorAll(".hero-image-frame img, .menu-card-media img");
  images.forEach((img) => {
    const wrapper = img.closest(".hero-image-frame, .menu-card-media");
    const markLoaded = () => {
      img.classList.add("is-loaded");
      if (wrapper) {
        const src = img.currentSrc || img.getAttribute("src");
        if (src) {
          wrapper.style.setProperty("--bg-img", `url("${src}")`);
        }
        wrapper.classList.add("loaded");
      }
    };

    if (img.complete && img.naturalWidth > 0) {
      requestAnimationFrame(markLoaded);
    } else {
      img.addEventListener("load", markLoaded, { once: true });
      img.addEventListener("error", markLoaded, { once: true });
    }
  });
}

/**
 * Smooth scroll-triggered reveal for text, cards, and sections
 */
function initScrollReveal() {
  const targets = document.querySelectorAll(
    ".section-header, .highlight-card, .vm-card, .rating-summary-banner, .review-card, .footer-info-card, .map-wrapper"
  );
  targets.forEach((el) => el.classList.add("reveal"));

  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );

  observeRevealElements(document.querySelectorAll(".reveal"));
}

function observeRevealElements(elements) {
  if (!revealObserver) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  elements.forEach((el) => revealObserver.observe(el));
}

/**
 * Category filter button interaction
 */
function setupCategoryFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderMenuCards(btn.dataset.filter || "all");
    });
  });
}

/**
 * Mobile hamburger menu toggle
 */
function setupMobileNav() {
  const toggleBtn = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (!toggleBtn || !navLinks) return;

  toggleBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });
}

/**
 * Live IST (Asia/Kolkata) open/closed indicator for 9:30 AM – 11:30 PM
 */
function updateOpenStatusBadge() {
  const statusTextEl = document.getElementById("live-status-text");
  const statusDotEl = document.getElementById("live-status-dot");
  if (!statusTextEl || !statusDotEl) return;

  try {
    const now = new Date();
    const istString = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
    const istDate = new Date(istString);
    const totalMinutes = istDate.getHours() * 60 + istDate.getMinutes();

    const openMinutes = 9 * 60 + 30;  // 9:30 AM
    const closeMinutes = 23 * 60 + 30; // 11:30 PM

    const isOpen = totalMinutes >= openMinutes && totalMinutes <= closeMinutes;
    if (isOpen) {
      statusDotEl.classList.remove("closed");
      statusTextEl.textContent = "Open Now • 9:30 AM – 11:30 PM";
    } else {
      statusDotEl.classList.add("closed");
      statusTextEl.textContent = "Closed Now • Opens 9:30 AM";
    }
  } catch {
    statusTextEl.textContent = "Open Daily • 9:30 AM – 11:30 PM";
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
