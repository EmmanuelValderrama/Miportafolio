(function () {
  var root = document.documentElement;
  var theme = "dark";

  try {
    var stored = localStorage.getItem("portfolio-theme");
    if (stored === "light" || stored === "dark") {
      theme = stored;
    }
  } catch (error) {
    /* localStorage bloqueado: se usa el tema oscuro por defecto. */
  }

  root.dataset.theme = theme;
  root.classList.remove("no-js");
  root.classList.add("js");

  var metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute("content", theme === "dark" ? "#10131a" : "#f7f5ef");
  }
})();
