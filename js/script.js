// The website is initialized through js/main.js (ES modules).
// Guestbook integration lives in js/guestbook.js.
document.addEventListener("DOMContentLoaded", () => {
  const popup = document.getElementById("privacy-popup");
  const accept = document.getElementById("privacy-accept");

  if (!popup || !accept) return;

  if (localStorage.getItem("privacyNoticeAccepted") === "true") {
    popup.style.display = "none";
  }

  accept.addEventListener("click", () => {
    localStorage.setItem("privacyNoticeAccepted", "true");
    popup.style.display = "none";
  });
});