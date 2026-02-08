import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import Quotes from "./Quotes";
import Invoices from "./Invoices";

function App() {
  const [showSidebar, setShowSidebar] = useState(false);

  return (
    <Router>
      {showSidebar && <Sidebar closeSidebar={() => setShowSidebar(false)} />}
      
      {/* Top Bar */}
      <div style={styles.topBar}>
        <button 
          style={styles.menuButton}
          onClick={() => setShowSidebar(true)}
        >
          ☰
        </button>
        <h3>Zoho Clone</h3>
      </div>

      {/* Page Content */}
      <div>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/quotes" element={<Quotes />} />
          <Route path="/invoices" element={<Invoices />} />
        </Routes>
      </div>
    </Router>
  );
}

const styles = {
  topBar: {
    height: "60px",
    background: "#0a2a66",
    color: "white",
    display: "flex",
    alignItems: "center",
    gap: "15px",
    padding: "0 20px",
    position: "sticky",
    top: 0,
    zIndex: 500
  },
  menuButton: {
    fontSize: "24px",
    background: "none",
    border: "none",
    color: "white",
    cursor: "pointer"
  }
};

export default App;
