(function () {
  const button = document.querySelector(".menu-toggle");
  const nav = document.getElementById("global-nav");

  if (!button || !nav) return;

  button.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
})();
