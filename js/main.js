/* ==========================================================================
   A&B VENTURES — MAIN JS
   Section 1: nav behavior only. We'll add to this file as we build more.
   ========================================================================== */

// Run once the HTML is fully loaded and parsed
document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initScrolledHeader();
  initListingsFilter();
  initGalleryThumbs();
  initScrollReveal();
  initButtonRipple();
  initFormSubmit();
});

/**
 * Opens/closes the mobile nav when the hamburger button is tapped.
 */
function initMobileNav() {
  const toggleBtn = document.querySelector(".nav-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (!toggleBtn || !navLinks) return; // safety check — page might not have a nav

  toggleBtn.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    // Swap the icon between "menu" and "close", and tell screen readers the state
    toggleBtn.setAttribute("aria-expanded", isOpen);
    toggleBtn.querySelector(".material-symbols-outlined").textContent = isOpen
      ? "close"
      : "menu";
  });

  // Close the menu automatically when a link is tapped (better mobile UX)
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
      toggleBtn.querySelector(".material-symbols-outlined").textContent = "menu";
    });
  });
}

/**
 * Adds a "scrolled" class to the header after the user scrolls past 40px.
 * CSS uses this class to give the nav a solid background + shadow.
 */
function initScrolledHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;

  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 40);
  });
}

/**
 * Filters property cards on the Listings page by type (all / sale / rent).
 * Only runs if a .filter-bar exists on the current page.
 */
function initListingsFilter() {
  const filterBar = document.querySelector(".filter-bar");
  if (!filterBar) return; // this page has no listings — skip

  const buttons = filterBar.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".property-card");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update which button looks "active"
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filterValue = btn.dataset.filter; // "all" | "sale" | "rent"

      cards.forEach((card) => {
        const matches = filterValue === "all" || card.dataset.type === filterValue;
        card.classList.toggle("hidden", !matches);
      });
    });
  });
}

/**
 * Property Details page: clicking a thumbnail highlights it and updates
 * the main photo. Right now these are icon placeholders — once real photos
 * are added, swap the icon-setting lines below for `mainPhoto.src = thumb.dataset.src`.
 */
function initGalleryThumbs() {
  const mainPhoto = document.querySelector(".gallery-main");
  const thumbs = document.querySelectorAll(".gallery-thumb");
  if (!mainPhoto || thumbs.length === 0) return; // not on the details page

  thumbs.forEach((thumb) => {
    thumb.addEventListener("click", () => {
      thumbs.forEach((t) => t.classList.remove("active"));
      thumb.classList.add("active");

      // Placeholder swap — update the big photo's icon + label to match
      const icon = thumb.dataset.icon;
      const label = thumb.dataset.label;
      mainPhoto.querySelector(".material-symbols-outlined").textContent = icon;
      mainPhoto.querySelector(".label").textContent = label;
    });
  });
}

/**
 * Fades + slides elements in as they scroll into view, instead of everything
 * being visible immediately. Any element with class="reveal" qualifies —
 * add the class to a section and it'll animate in automatically.
 */
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal");
  if (targets.length === 0) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target); // animate once, then stop watching
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((target) => observer.observe(target));
}

/**
 * Adds a subtle "ripple" circle at the exact point a button is clicked —
 * a small, expensive-feeling touch used across the site's buttons.
 */
function initButtonRipple() {
  document.querySelectorAll(".btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement("span");
      const size = Math.max(rect.width, rect.height);

      ripple.className = "ripple";
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;

      btn.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  });
}

/**
 * Handles the Book Viewing and Contact forms on the Contact page.
 * There's no backend yet, so this just confirms the submission to the
 * user and resets the form. When a backend/email service is added later,
 * this is the exact function to update — replace the setTimeout block
 * with a real fetch() call to your form endpoint.
 */
function initFormSubmit() {
  document.querySelectorAll(".site-form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault(); // stop the page from reloading

      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.innerHTML = "Sending...";
      submitBtn.disabled = true;

      // Placeholder for a real submission — swap this for a fetch() call
      // to your backend, email service (e.g. Formspree), or CRM later.
      setTimeout(() => {
        submitBtn.innerHTML =
          '<span class="material-symbols-outlined">check</span> Message Sent';
        form.reset();

        setTimeout(() => {
          submitBtn.innerHTML = originalText;
          submitBtn.disabled = false;
        }, 2500);
      }, 900);
    });
  });
}
