let button = document.querySelector("#install");
console.log(button);
let installPrompt = null;
window.addEventListener("beforeinstallprompt", (event) => {
  console.log("hello");
  event.preventDefault();
  installPrompt = event;
  button.removeAttribute("hidden");
});
  button.addEventListener("click", async () => {
    if (!installPrompt) {
      return;
    }
    const result = await installPrompt.prompt();
    console.log(`Install prompt was: ${result.outcome}`);
    installPrompt = null;
    button.setAttribute("hidden", "");
  });
