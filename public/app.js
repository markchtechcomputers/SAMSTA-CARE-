const menuToggle = document.querySelector("#menuToggle");
const primaryNav = document.querySelector("#primaryNav");
if (menuToggle && primaryNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  primaryNav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    primaryNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }));
}
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && primaryNav?.classList.contains("open")) {
    primaryNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
    menuToggle?.focus();
  }
});
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");
if (contactForm && formStatus) {
  contactForm.addEventListener("submit", async event => {
    event.preventDefault();
    const button = contactForm.querySelector("button[type='submit']");
    const payload = Object.fromEntries(new FormData(contactForm).entries());
    button.disabled = true;
    button.textContent = "Sending…";
    formStatus.textContent = "";
    formStatus.classList.remove("error");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.message || "Unable to send enquiry.");
      formStatus.textContent = "Thank you. Your enquiry has been received. You can also reach us on WhatsApp.";
      contactForm.reset();
    } catch (error) {
      formStatus.textContent = `${error.message} Contact us directly on +254 724 242 185.`;
      formStatus.classList.add("error");
    } finally {
      button.disabled = false;
      button.innerHTML = 'Send enquiry <span>→</span>';
    }
  });
}
