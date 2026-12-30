/* Metricool Website Tracker for Taskz22.
   Metricool states that its tracker uses no cookies or browser storage. */
(function () {
  function loadMetricool(callback) {
    var head = document.getElementsByTagName("head")[0];
    var script = document.createElement("script");
    script.type = "text/javascript";
    script.src = "https://tracker.metricool.com/resources/be.js";
    script.onload = callback;
    script.onreadystatechange = callback;
    head.appendChild(script);
  }
  loadMetricool(function () {
    if (window.beTracker && typeof window.beTracker.t === "function") {
      window.beTracker.t({ hash: "83ba66b2d3c52d2dc0324fdfb2afe206" });
    }
  });
})();