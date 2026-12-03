function accordian(button, content) {
  content.style.maxHeight = "0px";
  content.style.overflow = "hidden";

  if (button.tabIndex === -1) {
    button.tabIndex = 0;
  }

  function toggle() {
    content.classList.toggle("open");
    if (content.classList.contains("open")) {
      button.ariaExpanded = true;
      content.maxHeight = "600px";
    } else {
      content.maxHeight = "0px";
      button.ariaExpanded = false;
    }
  }

  button.addEventListener("click", () => {
    toggle();
  });

  button.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      toggle();
    }
  });
}

module.exports = accordian;
