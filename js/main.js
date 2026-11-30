document.addEventListener("DOMContentLoaded", () => {
  const pages = [...document.querySelectorAll(".page")];
  const navLinks = [...document.querySelectorAll(".nav-link")];
  const nav = document.getElementById("mainNav");
  const menuToggle = document.getElementById("menuToggle");

  function showPage(pageId) {
    if (!document.getElementById(pageId)) return;
    pages.forEach(page => page.classList.toggle("active", page.id === pageId));
    navLinks.forEach(link => link.classList.toggle("active", link.dataset.page === pageId));
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "smooth" });
    history.replaceState(null, "", `#${pageId}`);
  }

  navLinks.forEach(link => link.addEventListener("click", () => showPage(link.dataset.page)));
  document.querySelectorAll("[data-go]").forEach(button => button.addEventListener("click", () => showPage(button.dataset.go)));
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  const content = window.LOVE_SYNC_CONTENT || {};
  if (content.welcomeTitle) {
    const title = document.getElementById("welcomeTitle");
    const parts = content.welcomeTitle.split(",");
    if (parts.length > 1) title.innerHTML = `${escapeHTML(parts[0])},<br><em>${escapeHTML(parts.slice(1).join(",").trim().replace(/\.$/, ""))}.</em>`;
    else title.textContent = content.welcomeTitle;
  }
  if (content.welcomeMessage) document.getElementById("welcomeMessage").textContent = content.welcomeMessage;

  const start = new Date(2026, 9, 1); // Octubre = 9 en JavaScript
  const today = new Date();
  const days = Math.max(0, Math.floor((new Date(today.getFullYear(), today.getMonth(), today.getDate()) - start) / 86400000));
  document.getElementById("dayCounter").textContent = days.toLocaleString("es-CO");

  const initialPage = location.hash.replace("#", "");
  if (initialPage && document.getElementById(initialPage)) showPage(initialPage);
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}
