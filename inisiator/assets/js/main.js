/* One location for the ASIB administrator recipient. Verify before publishing. */
const WHATSAPP_NUMBER = "6282138007102";
const MESSAGE = "Assalamu'alaikum Admin ASIB, saya ingin bertanya tentang Inisiator — Ruang Belajar dan Berkarya ASIB. Mohon informasi jadwal, kebutuhan perangkat, proses pendaftaran, dan persetujuan orang tua/wali. Terima kasih.";
const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");
if (menu && nav) {
  menu.addEventListener("click", () => {
    const expanded = menu.getAttribute("aria-expanded") === "true";
    menu.setAttribute("aria-expanded", String(!expanded));
    menu.setAttribute("aria-label", expanded ? "Buka navigasi" : "Tutup navigasi");
    nav.classList.toggle("open", !expanded);
  });
  nav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement && !event.target.matches("[data-wa]")) {
      menu.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-label", "Buka navigasi");
      nav.classList.remove("open");
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
      menu.setAttribute("aria-expanded", "false");
      menu.setAttribute("aria-label", "Buka navigasi");
      nav.classList.remove("open");
      menu.focus();
    }
  });
}
const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MESSAGE)}`;
document.querySelectorAll("[data-wa]").forEach((link) => link.setAttribute("href", url));
