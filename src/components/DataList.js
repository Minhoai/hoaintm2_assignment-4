import { useEffect, useState, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function DataList({ search }) {
  const { theme } = useContext(ThemeContext);
  const isLight = theme === "light";

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const signal = controller.signal;

    async function fetchData() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("https://jsonplaceholder.typicode.com/users", {
          signal,
        });

        if (!res.ok) throw new Error("Fetch failed");

        const data = await res.json();
        setItems(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Unknown error");
        }
      } finally {
        setLoading(false);
      }
    }

    fetchData();

    return () => controller.abort();
  }, []);

  const filtered = items.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()),
  );

  const styles = {
    container: {
      padding: "16px",
      overflowX: "auto",
    },
    table: {
      width: "100%",
      borderCollapse: "collapse",
      background: isLight ? "#ffffff" : "#2a2a3e",
      color: isLight ? "#333" : "#e0e0e0",
      boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
      borderRadius: "8px",
      overflow: "hidden",
    },
    thead: {
      background: isLight ? "#f5f5f5" : "#1a1a2e",
    },
    th: {
      padding: "16px",
      textAlign: "left",
      fontWeight: "bold",
      fontSize: "14px",
      borderBottom: `2px solid ${isLight ? "#e0e0e0" : "#444"}`,
      color: isLight ? "#333" : "#e0e0e0",
    },
    td: {
      padding: "14px 16px",
      borderBottom: `1px solid ${isLight ? "#e0e0e0" : "#444"}`,
      fontSize: "14px",
      color: isLight ? "#333" : "#e0e0e0",
    },
    tbody: {
      background: isLight ? "#ffffff" : "#2a2a3e",
    },
    tr: {
      transition: "background-color 0.2s ease",
      cursor: "pointer",
    },
    trHover: {
      background: isLight ? "#f9f9f9" : "#383852",
    },
    spinner: {
      textAlign: "center",
      padding: "40px",
      fontSize: "18px",
      color: isLight ? "#666" : "#aaa",
    },
    errorBox: {
      background: "#ffe0e0",
      border: "1px solid #ff6b6b",
      color: "#c0392b",
      borderRadius: "8px",
      padding: "16px",
      margin: "16px",
    },
    notFound: {
      textAlign: "center",
      padding: "40px",
      color: isLight ? "#999" : "#666",
      fontSize: "16px",
    },
  };

  if (loading) {
    return <div style={styles.spinner}>Dang tai du lieu...</div>;
  }

  if (error) {
    return <div style={styles.errorBox}>Loi: {error}</div>;
  }

  if (!filtered.length) {
    return (
      <div style={styles.notFound}>Khong tim thay ket qua cho "{search}"</div>
    );
  }

  return (
    <div style={styles.container}>
      <table style={styles.table}>
        <thead style={styles.thead}>
          <tr>
            <th style={styles.th}>Tên</th>
            <th style={styles.th}>Email</th>
            <th style={styles.th}>Công ty</th>
            <th style={styles.th}>Website</th>
          </tr>
        </thead>
        <tbody style={styles.tbody}>
          {filtered.map((user) => (
            <tr key={user.id} style={styles.tr}>
              <td style={styles.td}>{user.name}</td>
              <td style={styles.td}>{user.email}</td>
              <td style={styles.td}>{user.company.name}</td>
              <td style={styles.td}>{user.website}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p
        style={{
          color: isLight ? "#666" : "#aaa",
          fontSize: "13px",
          marginBottom: "12px",
          textAlign: "right",
        }}
      >
        Có {filtered.length} / {items.length} kết quả tìm kiếm
      </p>
    </div>
  );
}
export default DataList;
