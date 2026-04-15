import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const isLight = theme === "light";

  const styles = {
    header: {
      background: isLight ? "#ffffff" : "#1a1a2e",
      color: isLight ? "#333333" : "#e0e0e0",
      padding: "12px 24px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      borderBottom: `1px solid ${isLight ? "#e8e8e8" : "#333"}`,
    },
    button: {
      padding: "6px 14px",
      border: "none",
      cursor: "pointer",
      fontSize: "13px",
      background: "transparent",
      color: isLight ? "#333" : "#e0e0e0",
      transition: "opacity 0.2s ease",
      borderBottom: `1px solid ${isLight ? "#333" : "#e0e0e0"}`,
    },
  };

  return (
    <header style={styles.header}>
      <div style={{ fontSize: "16px", fontWeight: "500" }}>
        Happy Learning React
      </div>
      <button onClick={toggleTheme} style={styles.button}>
        {isLight ? "Dark" : "Light"}
      </button>
    </header>
  );
}
export default Header;
