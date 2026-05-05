const body = document.body;
const loader = document.getElementById("loader");
const navbar = document.getElementById("mainNav");
const cursorGlow = document.getElementById("cursorGlow");
const revealElements = document.querySelectorAll(".reveal");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("main section[id]");
const navbarCollapse = document.getElementById("navbarMenu");
const contactForm = document.querySelector(".contact-form-wrap form");

body.classList.add("loading");

window.addEventListener("load", () => {
  window.setTimeout(() => {
    loader.classList.add("hidden");
    body.classList.remove("loading");
  }, 700);
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  {
    threshold: 0.18,
  }
);

revealElements.forEach((element) => revealObserver.observe(element));

function updateNavbarState() {
  if (window.scrollY > 20) {
    navbar.classList.add("nav-scrolled");
  } else {
    navbar.classList.remove("nav-scrolled");
  }
}

function updateActiveNavLink() {
  const currentPosition = window.scrollY + 120;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");

    if (currentPosition >= sectionTop && currentPosition < sectionTop + sectionHeight) {
      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${sectionId}`);
      });
    }
  });
}

function closeMobileMenu() {
  if (!navbarCollapse.classList.contains("show")) {
    return;
  }

  const collapseInstance = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
  collapseInstance.hide();
}

navLinks.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

window.addEventListener("scroll", () => {
  updateNavbarState();
  updateActiveNavLink();
});

updateNavbarState();
updateActiveNavLink();

if (window.matchMedia("(min-width: 768px)").matches && cursorGlow) {
  window.addEventListener("mousemove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const mailSubject = encodeURIComponent(subject || "Portfolio Inquiry");
    const mailBody = encodeURIComponent(
      `Name: ${name || "Not provided"}\nEmail: ${email || "Not provided"}\n\nMessage:\n${message || "Hello Noor Ul Ain,"}`
    );

    window.location.href = `mailto:Noorulain6670@gmail.com?subject=${mailSubject}&body=${mailBody}`;
  });
}
