import { init as initdarkMode } from "../js/dark-mode.js";
import { init as initNavbar } from "../js/nav.js";
import { backtotop } from "../js/backtotop.js";

//
// let close = document.getElementById("close");

document.addEventListener("DOMContentLoaded", () => {
  initdarkMode();
  initNavbar();
});
backtotop();
