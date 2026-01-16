import { useContext } from "react";
import { SettingsContext } from "../SettingsContext.jsx";

export default function Header() {
  const { language } = useContext(SettingsContext);

  const title = language === "th" ? "ยินดีต้อนรับ" : "Welcome";

  return (
    <header className="header">
      <h1>{title}</h1>
      <p className="sub">
        {language === "th" ? "เลือกธีมและภาษาได้เลย" : "Choose your theme and language"}
      </p>
    </header>
  );
}
