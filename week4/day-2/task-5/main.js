if (navigator.serviceWorker) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("../sw.js")
      .then((reg) => console.log("ServiceWorker registered successfully"))
      .catch((err) => {
        console.error(`Installation error: ${err}`);
      });
  });
}
