import React from "react";

export default function Dashboard() {
  return (
    <div style={styles.container}>
      <h1>Welcome to Your Dashboard</h1>

      <div style={styles.cards}>
        <div style={styles.card}>Quotes</div>
        <div style={styles.card}>Invoices</div>
        <div style={styles.card}>Reports</div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    flex: 1,
    padding: "40px",
    background: "#f4f6f9"
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "20px",
    marginTop: "20px"
  },
  card: {
    background: "white",
    padding: "40px",
    borderRadius: "12px",
    textAlign: "center",
    fontWeight: "bold",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    cursor: "pointer"
  }
};
