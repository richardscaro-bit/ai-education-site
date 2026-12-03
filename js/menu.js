/* Phone menu toggle for the local preview. Uses body.menu-open with the existing CSS. Matches html/home-menu.html. */
(function () {
  var button = document.querySelector(".menu-toggle");
  if (!button) { return; }

  function isOpen() {
    return document.body.classList.contains("menu-open");
  }

  function setOpen(open) {
    document.body.classList.toggle("menu-open", open);
    button.setAttribute("aria-expanded", open ? "true" : "false");
    button.textContent = open ? "Close menu" : "Menu";
  }

  button.addEventListener("click", function () {
    setOpen(!isOpen());
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && isOpen()) {
      setOpen(false);
    }
  });
})();
