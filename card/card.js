/* Keep the screen awake while the card is shown, so it does not dim while someone scans. */
(function () {
  "use strict";
  if (!("wakeLock" in navigator)) return;
  var lock = null;
  function request() {
    if (document.visibilityState !== "visible") return;
    navigator.wakeLock.request("screen").then(function (l) { lock = l; }).catch(function () { /* not allowed: ignore */ });
  }
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "visible" && !lock) request(); });
  document.addEventListener("visibilitychange", function () { if (document.visibilityState !== "visible") lock = null; });
  request();
})();
