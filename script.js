/* ================= SETTINGS – edit these ================= */
const SETTINGS = {
  whatsapp: "2557XXXXXXXX",          // your number, country code first, no "+" or spaces
  offerEnds: "2026-12-31T23:59:59",  // a REAL end date for your offer
};

/* ================= 1. Mobile menu ================= */
const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector(".nav");
if (menuBtn && nav) {
  menuBtn.addEventListener("click", () => nav.classList.toggle("open"));
}

/* ================= 2. WhatsApp links =================
   Any link with data-wa="your message" becomes a WhatsApp link
   that opens a chat with the message already typed. */
document.querySelectorAll("[data-wa]").forEach((link) => {
  const message = encodeURIComponent(link.dataset.wa);
  link.href = `https://wa.me/${SETTINGS.whatsapp}?text=${message}`;
  link.target = "_blank";
  link.rel = "noopener";
});

/* Phone links */
document.querySelectorAll("[data-tel]").forEach((link) => {
  link.href = `tel:+${SETTINGS.whatsapp}`;
});

/* ================= 3. Countdown timer =================
   Counts down to SETTINGS.offerEnds. Every element with
   class "timer" on the page is updated. */
const timers = document.querySelectorAll(".timer");
function updateTimers() {
  const diff = new Date(SETTINGS.offerEnds) - new Date();
  if (diff <= 0) {
    timers.forEach((t) => (t.innerHTML = "<p>Ofa Imeisha</p>"));
    return;
  }
  const days  = Math.floor(diff / 86400000);
  const hours = Math.floor((diff / 3600000) % 24);
  const mins  = Math.floor((diff / 60000) % 60);
  const secs  = Math.floor((diff / 1000) % 60);
  const pad = (n) => String(n).padStart(2, "0");
  timers.forEach((t) => {
    t.innerHTML = `
      <div><b>${pad(days)}</b><small>SIKU</small></div>
      <div><b>${pad(hours)}</b><small>MASAA</small></div>
      <div><b>${pad(mins)}</b><small>DAKIKA</small></div>
      <div><b>${pad(secs)}</b><small>SEKUNDE</small></div>`;
  });
}
if (timers.length) {
  updateTimers();
  setInterval(updateTimers, 1000);
}

/* ================= 4. Footer year ================= */
document.querySelectorAll(".year").forEach((el) => (el.textContent = new Date().getFullYear()));
