import React from "react";
import "./Dashboard.css";

const Dashboard = ({ movies }) => {
  const total = movies.length;
  const avg = total === 0 ? 0 : (movies.reduce((s, m) => s + Number(m.rating), 0) / total);

  return (
    <div className="dashboard">
      <h2>Dashboard</h2>
      <div className="dash-cards">
        <div className="card">
          <h3>Total films</h3>
          <p>{total}</p>
        </div>
        <div className="card">
          <h3>Note moyenne</h3>
          <p>{avg ? avg.toFixed(2) : "—"}</p>
        </div>
      </div>
      <div style={{ marginTop: 20 }}>
        <h4>Top 3 films (par note)</h4>
        <ol>
          {movies
            .slice()
            .sort((a, b) => b.rating - a.rating)
            .slice(0, 3)
            .map((m) => (
              <li key={m.id}>{m.title} — {Number(m.rating).toFixed(1)}</li>
            ))}
        </ol>
      </div>
    </div>
  );
};

export default Dashboard;
