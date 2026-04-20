const navLinks = document.querySelectorAll('nav a[href^="#"]');
const sections = document.querySelectorAll("section[id]");
const cards = document.querySelectorAll(".card");
const servicePreview = document.querySelector(".service-preview");
const form = document.querySelector("form");
const statusMessage = document.querySelector(".form-status");
const submitButton = document.getElementById("form-submit");

navLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const target = document.querySelector(link.getAttribute("href"));

    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

const updateActiveLink = () => {
  let currentSectionId = "home";

  sections.forEach((section) => {
    const top = window.scrollY;
    const offset = section.offsetTop - 120;
    const height = section.offsetHeight;

    if (top >= offset && top < offset + height) {
      currentSectionId = section.id;
    }
  });

  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${currentSectionId}`;
    link.classList.toggle("active", isActive);
  });
};

cards.forEach((card) => {
  const selectCard = () => {
    cards.forEach((item) => item.classList.remove("active"));
    card.classList.add("active");

    const serviceName = card.querySelector("h3")?.textContent ?? "this service";
    const serviceText = card.querySelector("p")?.textContent ?? "";

    servicePreview.textContent = `${serviceName}: ${serviceText}`;
  };

  card.addEventListener("click", selectCard);
  card.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      selectCard();
    }
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  submitButton.disabled = true;
  statusMessage.textContent = "Thanks! Your message is ready to send.";

  form.reset();

  window.setTimeout(() => {
    submitButton.disabled = false;
    statusMessage.textContent = "";
  }, 3000);
});

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);
