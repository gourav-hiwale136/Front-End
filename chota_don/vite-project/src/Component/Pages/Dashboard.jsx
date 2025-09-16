import React from "react";
// import Sidebar from "../Sidebar";

const Dashboard = () => {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <main style={{ marginLeft: "220px", padding: "20px" }}>
        <h1>Welcome to Admin Dashboard</h1>
        <p>Here you can manage users and view analytics.</p>
      </main>
    </div>
  );
};

export default Dashboard;
