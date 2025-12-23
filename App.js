import { useEffect, useState } from "app";
import AdminView from "./components/AdminView";
import VoteView from "./components/VoteView";
import ResultsView from "./components/ResultsView";

function App() {
  const [view, setView] = useState("admin");

  // Tema: "dark" o "light", guardado en localStorage
  const [theme, setTheme] = useState(() => {
    if (typeof window === "undefined") return "dark";
    return window.localStorage.getItem("theme") || "dark";
  });

  // Aplicar tema al <html data-theme="...">
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-theme", theme);
    window.localStorage.setItem("theme", theme);
  }, [theme]);

  // Leer el hash (#/votar, #/admin, #/resultados) para soportar links directos
  useEffect(() => {
    const applyHashView = () => {
      const hash = window.location.hash.replace("#/", "");
      if (hash === "votar") setView("vote");
      else if (hash === "resultados") setView("results");
      else if (hash === "admin") setView("admin");
    };

    applyHashView();
    window.addEventListener("hashchange", applyHashView);
    return () => window.removeEventListener("hashchange", applyHashView);
  }, []);

  const goTo = (nextView) => {
    setView(nextView);
    if (nextView === "admin") window.location.hash = "#/admin";
    else if (nextView === "vote") window.location.hash = "#/votar";
    else if (nextView === "results") window.location.hash = "#/resultados";
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-top">
          <h1>Encuesta RD</h1>
          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label="Cambiar tema"
          >
            {theme === "dark" ? "☀️" : "🌙"}
          </button>
        </div>
        <p className="subtitle">
          Proyecto Final — Registro de participantes, preguntas, opciones y reporte
        </p>
      </header>

      <nav className="app-nav">
        <button
          className={view === "admin" ? "nav-btn active" : "nav-btn"}
          onClick={() => goTo("admin")}
        >
          Administración
        </button>
        <button
          className={view === "vote" ? "nav-btn active" : "nav-btn"}
          onClick={() => goTo("vote")}
        >
          Encuesta
        </button>
        <button
          className={view === "results" ? "nav-btn active" : "nav-btn"}
          onClick={() => goTo("results")}
        >
          Resultados
        </button>
      </nav>

      <main className="app-main">
        {view === "admin" && <AdminView />}
        {view === "vote" && <VoteView />}
        {view === "results" && <ResultsView />}
      </main>

      {/* Footer */}
<footer className="app-footer">
        <div className="app-footer-left">
          <span className="app-footer-label">Encuesta RD</span>
          <span className="app-footer-year">© {new Date().getFullYear()}</span>
        </div>

        <div className="app-footer-right">
          <span>
          <strong>Jorge Paula Nova - 100168725</strong>
          </span>
          <span className="app-footer-team">
            Integrantes del equipo: ___________________________
          </span>
          {/* Aqui pueden escribir us nombres para el footer y que aparezca el nombre de los integrantes con su matricula
          */}
        </div>
      </footer>
    </div>
  );
}

export default App;
