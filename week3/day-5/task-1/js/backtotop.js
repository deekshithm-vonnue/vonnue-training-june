export function backtotop() {
  let backTop = document.getElementsByClassName("back-top");

  window.onscroll = function () {
    if (document.documentElement.scrollTop > 200) {
      backTop[0].style.display = "block";
    } else {
      backTop[0].style.display = "none";
    }
  };

  backTop[0].addEventListener("click", (e) => {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
  });
}
