let accordian = document.getElementsByClassName("accordian");

export function onClick() {
  Array.from(accordian).forEach((element, index) => {
    element.addEventListener("click", () => {
      console.log(index);
      var panel = element.nextElementSibling;
      closeAll(panel);
      if (panel.style.display == "block") {
        panel.style.display = "none";

        element.ariaExpanded = "false";
      } else {
        panel.style.display = "block";
        element.ariaExpanded = "true";
      }
    });
  });
}

function closeAll(panels) {
  Array.from(accordian).forEach((element) => {
    if (panels != element.nextElementSibling) {
      var panel = element.nextElementSibling;
      panel.style.display = "none";
      element.ariaExpanded = "false";
    }
  });
}

Array.from(accordian).forEach((element, index) => {
  element.addEventListener("keydown", (event) => {
    let nextind;
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        nextind = (index + 1) % accordian.length;
        accordian[nextind].focus();
        break;
      case "ArrowUp":
        event.preventDefault();
        if (index == 0) nextind = accordian.length - 1;
        else nextind = index - 1;
        accordian[nextind].focus();
        break;
      case "Home":
        event.preventDefault();
        accordian[0].focus();
        break;
      case "End":
        event.preventDefault();
        accordian[accordian.length - 1].focus();
        break;
      case "Enter":
        var panel = element.nextElementSibling;
        closeAll(panel);
        if (panel.style.display == "block") {
          panel.style.display = "none";

          element.ariaExpanded = "false";
        } else {
          panel.style.display = "block";
          element.ariaExpanded = "true";
        }
        break;
      case "Space":
        //    var panel = element.nextElementSibling;
        closeAll(panel);
        if (panel.style.display == "block") {
          panel.style.display = "none";

          element.ariaExpanded = "false";
        } else {
          panel.style.display = "block";
          element.ariaExpanded = "true";
        }
        break;
    }
  });
});
