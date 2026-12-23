// ERIC ❤️ WANJIS — countdowns use Kenya local time (Africa/Nairobi).
const WEDDING_DATE = { year: 2030, month: 12, day: 23 };
const RELATIONSHIP_START = { year: 2026, month: 7, day: 27 }; // First met: 27 July 2026

function kenyaNowParts() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Nairobi",
    year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
    hourCycle: "h23"
  }).formatToParts(new Date());
  const values = {};
  for (const part of parts) if (part.type !== "literal") values[part.type] = Number(part.value);
  return values;
}

// Create a real instant for a date/time interpreted in Kenya (UTC+3).
function kenyaDate(year, month, day, hour = 0, minute = 0, second = 0) {
  return new Date(Date.UTC(year, month - 1, day, hour - 3, minute, second));
}
function nextAnnualDate(month, day, nowParts) {
  let target = kenyaDate(nowParts.year, month, day);
  if (target.getTime() <= Date.now()) target = kenyaDate(nowParts.year + 1, month, day);
  return target;
}
function nextMonthlyDate(nowParts) {
  let year = nowParts.year, month = nowParts.month;
  let target = kenyaDate(year, month, 27);
  if (target.getTime() <= Date.now()) {
    month += 1;
    if (month > 12) { month = 1; year += 1; }
    target = kenyaDate(year, month, 27);
  }
  return target;
}
function renderTimer(elementId, targetDate, messageId, celebrationText) {
  const element = document.getElementById(elementId);
  const message = document.getElementById(messageId);
  if (!element || !message) return;
  let remaining = Math.max(0, targetDate.getTime() - Date.now());
  if (remaining <= 0) {
    element.innerHTML = '<div class="celebration">♥</div>';
    message.textContent = celebrationText;
    return;
  }
  const day = Math.floor(remaining / 86400000); remaining %= 86400000;
  const hour = Math.floor(remaining / 3600000); remaining %= 3600000;
  const minute = Math.floor(remaining / 60000); remaining %= 60000;
  const second = Math.floor(remaining / 1000);
  const values = [day, hour, minute, second];
  const labels = ["Days", "Hours", "Minutes", "Seconds"];
  element.innerHTML = values.map((value, i) =>
    `<div><strong>${String(value).padStart(2, "0")}</strong><span>${labels[i]}</span></div>`
  ).join("");
  message.textContent = "A little closer to another beautiful memory.";
}
function monthsTogether(nowParts) {
  let months = (nowParts.year - RELATIONSHIP_START.year) * 12
    + (nowParts.month - RELATIONSHIP_START.month);
  if (nowParts.day < RELATIONSHIP_START.day) months -= 1;
  return Math.max(0, months);
}
function updateCountdowns() {
  const now = kenyaNowParts();
  renderTimer("ericTimer", nextAnnualDate(6, 4, now), "ericMessage", "Happy Birthday, Eric! 🎂");
  renderTimer("wanjisTimer", nextAnnualDate(7, 24, now), "wanjisMessage", "Happy Birthday, Wanjis! 🌹");
  renderTimer("monthlyTimer", nextMonthlyDate(now), "monthlyMessage", "Happy monthly anniversary, my love! ❤️");
  renderTimer("weddingTimer", kenyaDate(WEDDING_DATE.year, WEDDING_DATE.month, WEDDING_DATE.day), "weddingMessage", "Today we say I DO! 💍");
  const months = monthsTogether(now);
  const label = document.getElementById("monthsTogether");
  if (label) label.textContent = `${months} ${months === 1 ? "month" : "months"} together — and counting ❤️`;
}

function createFloatingHeart() {
  const holder = document.getElementById("floatingHearts");
  if (!holder || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
  heart.style.left = `${Math.random() * 100}%`;
  heart.style.fontSize = `${12 + Math.random() * 18}px`;
  heart.style.animationDuration = `${8 + Math.random() * 7}s`;
  holder.appendChild(heart);
  setTimeout(() => heart.remove(), 16000);
}

document.addEventListener("DOMContentLoaded", () => {
  updateCountdowns();
  setInterval(updateCountdowns, 1000);
  setInterval(createFloatingHeart, 1300);
  const surpriseButton = document.getElementById("surpriseButton");
  const surpriseMessage = document.getElementById("surpriseMessage");
  surpriseButton?.addEventListener("click", () => {
    surpriseMessage.hidden = !surpriseMessage.hidden;
    surpriseButton.textContent = surpriseMessage.hidden ? "OPEN YOUR LITTLE SURPRISE ♥" : "CLOSE YOUR SURPRISE ♥";
  });
});
