// ===============================
// Archivo: js/main.js
// Funciones globales (tema y base)
// ===============================

// Persistencia del tema claro/oscuro
(function () {
  const root = document.documentElement;
  const key = "acme-theme";

  // Aplica el tema almacenado o claro por defecto
  const apply = (t) => {
    root.setAttribute("data-theme", t);
    localStorage.setItem(key, t);
  };

  // Inicializa
  apply(localStorage.getItem(key) || "light");

  // Botón del tema (si existe)
  const toggle = document.getElementById("themeToggle");
  if (toggle) {
    toggle.onclick = () =>
      apply(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  }
})();
