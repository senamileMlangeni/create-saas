import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaFileInvoice, FaQuoteRight, FaChartBar } from "react-icons/fa";

export default function Sidebar({ closeSidebar }) {
  return (
    <div style={styles.overlay} onClick={closeSidebar}>
      <div style={styles.sidebar} onClick={(e) => e.stopPropagation()}>
        <h2 style={styles.logo}>Zoho Clone</h2>

        <nav style={styles.nav}>
          <Link to="/" style={styles.link}><FaHome /> Dashboard</Link>
          <Link to="/quotes" style={styles.link}><FaQuoteRight /> Quotes</Link>
          <Link to="/invoices" style={styles.link}><FaFileInvoice /> Invoices</Link>
          <Link to="/" style={styles.link}><FaChartBar /> Reports</Link>
        </nav>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100vh",
    background: "rgba(0,0,0,0.4)",
    zIndex: 1000
  },
  sidebar: {
    width: "240px",
    height: "100%",
    background: "#0a2a66",
    color: "white",
    padding: "20px",
    animation: "slideIn 0.3s ease forwards"
  },
  logo: {
    marginBottom: "30px",
    fontWeight: "bold"
  },
  nav: {
    display: "flex",
    flexDirection: "column",
    gap: "18px"
  },
  link: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
    color: "white",
    textDecoration: "none"
  }
};
