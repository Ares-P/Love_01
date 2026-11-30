document.addEventListener("DOMContentLoaded", () => {
  const envelope = document.getElementById("envelope");
  const openButton = document.getElementById("openLetter");
  const modal = document.getElementById("letterModal");
  const closeButton = document.getElementById("closeLetter");
  const revealButton = document.getElementById("revealSurprise");
  const hiddenMessage = document.getElementById("hiddenMessage");

  function openLetter() {
    envelope.classList.add("open");
    window.setTimeout(() => {
      const content = window.LOVE_SYNC_CONTENT || {};
      const text = content.letterText && content.letterText.trim()
        ? content.letterText
        : "Aquí aparecerá tu carta cuando la escribas en el archivo js/content.js, dentro de la propiedad letterText.";
      const paragraph = modal.querySelector(".letter-placeholder");
      paragraph.textContent = text;
      modal.classList.add("show");
      modal.setAttribute("aria-hidden", "false");
    }, 450);
  }
  function closeLetter() {
    modal.classList.remove("show");
    modal.setAttribute("aria-hidden", "true");
    envelope.classList.remove("open");
  }
  openButton.addEventListener("click", openLetter);
  envelope.addEventListener("click", openLetter);
  envelope.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openLetter(); }
  });
  closeButton.addEventListener("click", closeLetter);
  modal.addEventListener("click", event => { if (event.target === modal) closeLetter(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeLetter(); });

  revealButton.addEventListener("click", () => {
    const isVisible = hiddenMessage.classList.toggle("show");
    hiddenMessage.setAttribute("aria-hidden", String(!isVisible));
    revealButton.innerHTML = isVisible ? "Guardar este momento <span>♡</span>" : "Hay algo más para ti <span>＋</span>";
    if (isVisible) hiddenMessage.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
});
