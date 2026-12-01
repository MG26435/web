// Mobile navigation
const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");
  });
}

// Reveal animation
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.12 });

revealElements.forEach(element => observer.observe(element));

// Page transition
document.querySelectorAll("a[data-transition]").forEach(link => {
  link.addEventListener("click", event => {
    const url = link.getAttribute("href");

    if (!url || url.startsWith("#") || event.ctrlKey || event.metaKey) return;

    event.preventDefault();
    document.querySelector(".page-transition")?.classList.add("active");

    setTimeout(() => {
      window.location.href = url;
    }, 450);
  });
});

// Property search
const searchForm = document.querySelector("#propertySearch");

if (searchForm) {
  searchForm.addEventListener("submit", event => {
    event.preventDefault();

    const keyword = document.querySelector("#searchKeyword").value.toLowerCase();
    const location = document.querySelector("#searchLocation").value.toLowerCase();
    const cards = document.querySelectorAll(".property-card");

    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const matchesKeyword = !keyword || text.includes(keyword);
      const matchesLocation = !location || text.includes(location);

      card.style.display = matchesKeyword && matchesLocation ? "" : "none";
    });
  });
}

// FAQ
document.querySelectorAll(".faq-question").forEach(question => {
  question.addEventListener("click", () => {
    question.parentElement.classList.toggle("open");
  });
});

// Contact form
const contactForm = document.querySelector("#contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.querySelector("#name").value.trim();
    const phone = document.querySelector("#phone").value.trim();
    const message = document.querySelector("#message").value.trim();

    if (!name || !phone || !message) {
      alert("Please complete all required fields.");
      return;
    }

    // Demo behavior: open WhatsApp with the inquiry.
    // Replace this number with your company's WhatsApp number.
    const companyNumber = "201000000000";
    const text = `Hello NOVA Real Estate!\nName: ${name}\nPhone: ${phone}\nMessage: ${message}`;

    window.open(
      `https://wa.me/${companyNumber}?text=${encodeURIComponent(text)}`,
      "_blank"
    );
  });
}