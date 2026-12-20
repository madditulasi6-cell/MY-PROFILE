const btn = document.getElementById("contact-btn");
const msg = document.getElementById("message");

btn.addEventListener("click", () => {
  msg.classList.toggle("hidden");
});