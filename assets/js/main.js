document.addEventListener("DOMContentLoaded", function () {
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var toggle = document.querySelector(".nav-toggle");
  var links = document.querySelector(".nav-links");
  if (!toggle || !links) return;

  var destinations = links.querySelector(".destination-nav");
  document.addEventListener("click", function (event) {
    if (destinations && !destinations.contains(event.target)) destinations.open = false;
  });
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && destinations && destinations.open) {
      destinations.open = false;
      destinations.querySelector("summary").focus();
    }
  });

  toggle.addEventListener("click", function () {
    var isOpen = links.classList.toggle("open");
    toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  });
});
