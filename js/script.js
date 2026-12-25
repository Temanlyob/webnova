// IMPORTANT: Replace this with your WhatsApp number in international format, without + or spaces.
const WHATSAPP_NUMBER = "918347106851";

const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

function whatsappUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

document.getElementById("enquiryForm").addEventListener("submit", event => {
  event.preventDefault();

  if (WHATSAPP_NUMBER.includes("X")) {
    alert("Please add your WhatsApp number in js/script.js first.");
    return;
  }

  const form = new FormData(event.currentTarget);
  const message = [
    "Hello WebNova! I would like to enquire about a website.",
    `Name: ${form.get("name")}`,
    `Business: ${form.get("business")}`,
    `Requirement: ${form.get("need")}`,
    `Details: ${form.get("message") || "Not provided"}`
  ].join("\\n");

  window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
});

document.querySelectorAll("[data-plan]").forEach(link => {
  link.addEventListener("click", event => {
    if (WHATSAPP_NUMBER.includes("X")) return;
    const plan = link.dataset.plan;
    link.href = whatsappUrl(`Hello WebNova! I am interested in the ${plan} website package. Please share the next steps.`);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
});

const floatingWhatsApp = document.getElementById("floatingWhatsApp");
floatingWhatsApp.addEventListener("click", event => {
  if (WHATSAPP_NUMBER.includes("X")) {
    event.preventDefault();
    alert("Please add your WhatsApp number in js/script.js first.");
    return;
  }
  floatingWhatsApp.href = whatsappUrl("Hello WebNova! I would like to discuss a website for my business.");
  floatingWhatsApp.target = "_blank";
  floatingWhatsApp.rel = "noopener noreferrer";
});
