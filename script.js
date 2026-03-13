const yearEl = document.getElementById("year");
const ctaButton = document.getElementById("cta-button");

if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

if (ctaButton) {
  ctaButton.addEventListener("click", () => {
    window.alert("Your website is ready to customize.");
  });
}
