import React from "react";

function Dashboard() {
  const username = localStorage.getItem("username");
  return (
    <div>
      <h2>Welcome to dashboard, {username}</h2>
    </div>
  );
}

export default Dashboard;
