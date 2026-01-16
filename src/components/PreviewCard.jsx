import { useContext } from "react";
import { SettingsContext } from "../SettingsContext.jsx";

export default function PreviewCard() {
  const { theme, language } = useContext(SettingsContext);

  const msg =
    language === "th"
      ? "นี่คือหน้าตัวอย่างการตั้งค่า"
      : "This is your preference preview.";

  return (
    <section className="card">
      <h2>Preview</h2>
      <div className="preview-item">
        <strong>Current Theme:</strong> {theme}
      </div>
      <div className="preview-item">
        <strong>Current Language:</strong> {language}
      </div>
      <div className="preview-message">{msg}</div>
    </section>
  );
}
