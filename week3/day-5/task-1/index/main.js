import { darkMode } from "../js/dark-mode.js";
import { openNavbar, closeNavbar } from "../js/nav.js";
import { backtotop } from "../js/backtotop.js";

let dark = document.getElementById("dark");
let open = document.getElementsByClassName("hamburger")[0];
let close = document.getElementById("close");

dark.addEventListener("click", () => {
  darkMode();
});
open.addEventListener("click", () => {
  openNavbar();
});

close.addEventListener("click", () => {
  closeNavbar();
});

backtotop();
