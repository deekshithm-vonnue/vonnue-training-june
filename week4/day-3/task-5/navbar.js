function openDrawer(hamburger, drawer) {
  hamburger.addEventListener("click", () => {
    drawer.classList.toggle("open");
    if (drawer.ariaExpanded === "true") {
      drawer.ariaExpanded = "false";
      return;
    }
    drawer.ariaExpanded = "true";
  });

  if (drawer.tabIndex === -1) {
    drawer.tabIndex = 0;
  }
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      drawer.classList.remove("open");
      drawer.ariaExpanded = "false";
    }
  });

  drawer.addEventListener("keydown", (event) => {
    let focusable = document.querySelectorAll(".drawer a");
    let firstFocusable = focusable[0];
    let lastFocusable = focusable[focusable.length - 1];
    if (event.key === "Tab") {
      if (event.shiftKey) {
        if (document.activeElement === firstFocusable) {
          event.preventDefault();
          lastFocusable.focus();
        } else if (document.activeElement == lastFocusable) {
          event.preventDefault();
          firstFocusable.focus();
        }
      }
    }
  });
}

module.exports = openDrawer;
