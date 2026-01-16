import Header from "./components/Header.jsx";
import SettingsPanel from "./components/SettingsPanel.jsx";
import PreviewCard from "./components/PreviewCard.jsx";
import { useContext } from "react";
import { SettingsContext } from "./SettingsContext.jsx";

export default function App() {
  const { theme } = useContext(SettingsContext);

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <Header />
        <div className="grid">
          <SettingsPanel />
          <PreviewCard />
        </div>
      </div>
    </div>
  );
}
