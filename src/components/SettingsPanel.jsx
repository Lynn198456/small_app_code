import { useContext } from "react";
import { SettingsContext } from "../SettingsContext.jsx";

export default function SettingsPanel() {
  const { theme, language, setTheme, setLanguage, resetSettings } =
    useContext(SettingsContext);

  return (
    <section className="card">
      <h2>Settings</h2>

      <div className="section">
        <div className="label">Theme</div>
        <div className="row">
          <button
            className={theme === "light" ? "btn active" : "btn"}
            onClick={() => setTheme("light")}
          >
            Light
          </button>
          <button
            className={theme === "dark" ? "btn active" : "btn"}
            onClick={() => setTheme("dark")}
          >
            Dark
          </button>
        </div>
      </div>

      <div className="section">
        <div className="label">Language</div>
        <div className="row">
          <button
            className={language === "en" ? "btn active" : "btn"}
            onClick={() => setLanguage("en")}
          >
            EN
          </button>
          <button
            className={language === "th" ? "btn active" : "btn"}
            onClick={() => setLanguage("th")}
          >
            TH
          </button>
        </div>
      </div>

      <div className="section">
        <button className="btn danger" onClick={resetSettings}>
          Reset
        </button>
      </div>
    </section>
  );
}
