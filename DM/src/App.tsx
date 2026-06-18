import { useEffect, useState } from "react";
import Toggle from "./Components/Toggle/Toggle";

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState<boolean>(() => {
    const savedMode = localStorage.getItem("dark-mode");
    return savedMode ? JSON.parse(savedMode) : false;
  });

  const handleDarkModeToggle = (enabled: boolean) => {
    setIsDarkMode(enabled);
    localStorage.setItem("dark-mode", JSON.stringify(enabled));
  };

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [isDarkMode]);

  return (
    <div>
      <h1>{isDarkMode ? "Dark Mode Enabled" : "Light Mode Enabled"}</h1>

      <Toggle
        label="Dark Mode"
        initial={isDarkMode}
        onToggle={handleDarkModeToggle}
        onColor="#000"
        offColor="#ccc"
      />

      <p>Toggle to Switch between dark and light mode</p>
    </div>
  );
};

export default App;
