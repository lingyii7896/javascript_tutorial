console.log("@@");

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("http://127.0.0.1:3003/test_offline/test02/service-worker.js")
      .then((registration) => {
        console.log("Service Worker 註冊成功，範圍:", registration.scope);
      })
      .catch((error) => {
        console.log("Service Worker 註冊失敗:", error);
      });
  });
}
