// Theme switch
const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  themeToggle.textContent = dark ? "Switch to light mode" : "Switch to dark mode";
});

// Show / hide control
const detailsButton = document.getElementById("detailsButton");
const details = document.getElementById("details");
detailsButton.addEventListener("click", function () {
  details.hidden = !details.hidden;
  detailsButton.textContent = details.hidden ? "Show more" : "Show less";
});

// Text-changing button
const tips = [
  "Never share your OTP or verification code with anyone.",
  "Update your phone and apps as soon as updates are available.",
  "Think before you click links in unexpected messages.",
  "Lock your screen whenever you step away.",
  "Use a different password for every account."
];
let tipIndex = -1;
document.getElementById("tipButton").addEventListener("click", function () {
  tipIndex = (tipIndex + 1) % tips.length;
  document.getElementById("tipText").textContent = tips[tipIndex];
});
