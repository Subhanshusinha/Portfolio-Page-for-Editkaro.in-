// ------------------------------
// NAVBAR - Active Link on Scroll + Smooth Scroll
// ------------------------------
document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", function (e) {
    // Smooth scroll to section if href starts with #
    if (this.getAttribute("href").startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }

    // Active class toggle
    document.querySelectorAll(".nav-link").forEach(l => l.classList.remove("active"));
    this.classList.add("active");
  });
});

// ------------------------------
// PORTFOLIO FILTER SYSTEM
// ------------------------------
const filterButtons = document.querySelectorAll(".portfolio-filter button");
const portfolioCards = document.querySelectorAll(".portfolio-cards .col"); // parent container

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    // Button active state
    filterButtons.forEach(b => b.classList.remove("active", "btn-primary"));
    filterButtons.forEach(b => b.classList.add("btn-outline-secondary"));
    btn.classList.add("active", "btn-primary");
    btn.classList.remove("btn-outline-secondary");

    // Get filter text
    const filter = btn.textContent.trim();

    portfolioCards.forEach(card => {
      const category = card.querySelector(".card-subtitle")?.textContent.trim();
      if (filter === "All Work" || category === filter) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});

// ------------------------------
// CALL TO ACTION - Button Actions
// ------------------------------
const startBtn = document.querySelector(".btn-primary.px-4.py-2");
const pricingBtn = document.querySelector(".btn-outline-secondary.px-4.py-2");

if (startBtn) {
  startBtn.addEventListener("click", () => {
    alert("🚀 Let's start your project! Contact us today.");
  });
}

if (pricingBtn) {
  pricingBtn.addEventListener("click", () => {
    alert("💰 Our pricing details will be shared with you soon!");
  });
}

// ------------------------------
// RESPONSIVENESS FIXES
// ------------------------------
// Collapse navbar automatically on link click (mobile only)
const navbarCollapse = document.getElementById("navbarNav");
const bsCollapse = new bootstrap.Collapse(navbarCollapse, { toggle: false });

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    if (window.innerWidth < 992) { // lg breakpoint
      bsCollapse.hide();
    }
  });
});

document.querySelectorAll('.portfolio-filter button').forEach(btn => {
  btn.addEventListener('click', function() {
    // Remove active class from all buttons
    document.querySelectorAll('.portfolio-filter button').forEach(b => {
      b.classList.remove('active', 'btn-primary');
      b.classList.add('btn-outline-secondary');
      b.setAttribute('aria-pressed', 'false');
    });
    // Add active class to clicked button
    this.classList.add('active', 'btn-primary');
    this.classList.remove('btn-outline-secondary');
    this.setAttribute('aria-pressed', 'true');

    const category = this.getAttribute('data-category');
    document.querySelectorAll('.portfolio-cards .col').forEach(card => {
      if (category === 'all' || card.getAttribute('data-category') === category) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});