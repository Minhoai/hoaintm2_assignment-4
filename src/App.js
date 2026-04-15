import { useState, useEffect, useContext } from "react";
import ThemeProvider from "./context/ThemeContext";
import { ThemeContext } from "./context/ThemeContext";
import Header from "./components/Header";
import DataList from "./components/DataList";

function AppContent() {
  const { theme } = useContext(ThemeContext);
  const isLight = theme === "light";
  const [search, setSearch] = useState("");

  useEffect(() => {
    document.title = search
      ? "Tim kiem: " + search
      : "React Week 4 - Hooks co ban";
  }, [search]);

  const styles = {
    app: {
      minHeight: "100vh",
      background: isLight ? "#f5f5f5" : "#0f0f23",
      fontFamily: "sans-serif",
      transition: "all 0.3s ease",
    },
    main: {
      maxWidth: "720px",
      margin: "0 auto",
      padding: "24px 16px",
    },
    searchBox: {
      width: "100%",
      padding: "12px 16px",
      borderRadius: "8px",
      border: `1px solid ${isLight ? "#ddd" : "#555"}`,
      fontSize: "15px",
      background: isLight ? "#fff" : "#2a2a3e",
      color: isLight ? "#333" : "#e0e0e0",
      outline: "none",
      boxSizing: "border-box",
      marginBottom: "16px",
    },
  };

  return (
    <div style={styles.app}>
      <Header />
      <main style={styles.main}>
        <input
          type="text"
          placeholder="Nhap ten nguoi dung..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={styles.searchBox}
        />
        <DataList search={search} />
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
