import React from "react";

export default function Invoices() {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.heading}>It's time to get paid!</h1>
        <p style={styles.text}>
          We don't want to boast too much, but sending amazing invoices and getting paid is easier than ever. Go ahead! Try it yourself.
        </p>

        <button style={styles.newButton}>NEW INVOICE</button>
        <a href="#" style={styles.importLink}>Import Invoices</a>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "calc(100vh - 60px)", // adjust for top bar
    background: "#f4f6f9",
    padding: "20px",
  },
  content: {
    textAlign: "center",
    background: "white",
    padding: "50px",
    borderRadius: "12px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    maxWidth: "600px",
    width: "100%"
  },
  heading: {
    fontSize: "28px",
    marginBottom: "20px",
    color: "#0a2a66"
  },
  text: {
    fontSize: "16px",
    marginBottom: "30px",
    color: "#555"
  },
  newButton: {
    background: "#0a2a66",
    color: "white",
    border: "none",
    padding: "12px 30px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
    marginBottom: "10px"
  },
  importLink: {
    display: "block",
    color: "#0a2a66",
    textDecoration: "underline",
    cursor: "pointer",
    marginTop: "10px",
    fontWeight: "bold"
  }
};
