import React from "react";
import "../styles/global.css";
import "../styles/Home.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-bg">
      <div className="home-content app-wrapper">

        <div className="gradient-border" style={{ padding: 20 }}>
          <div
            className="inner"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 20,
              flexWrap: "wrap",
            }}
          >
            <div>
              <h2 className="h1">Welcome back — let's focus on you</h2>
              <div style={{ color: "var(--muted)" }}>
                Personalized goals, simple tracking, and curated products.
              </div>

              <div style={{ marginTop: 12, display: "flex", gap: 10 }}>
                <button
                  className="btn-primary"
                  onClick={() => navigate("/activity")}
                >
                  Start Tracking
                </button>

                <button
                  className="btn-ghost"
                  onClick={() => navigate("/marketplace")}
                >
                  Explore Marketplace
                </button>
              </div>
            </div>

            <div style={{ minWidth: 280 }}>
              <div className="card" style={{ padding: 20 }}>
                <h3 className="h2">Today</h3>
                <div className="small-muted">3 activities • 540 kcal burned</div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid" style={{ marginTop: 18 }}>
          <div className="card clickable" onClick={() => navigate("/activity")}>
            <h3 className="h2">Activity</h3>
            <div className="small-muted">Log your workout</div>
          </div>

          <div className="card clickable" onClick={() => navigate("/diet")}>
            <h3 className="h2">Diet</h3>
            <div className="small-muted">Track your meals</div>
          </div>

          <div className="card clickable" onClick={() => navigate("/marketplace")}>
            <h3 className="h2">Marketplace</h3>
            <div className="small-muted">Find products</div>
          </div>
        </div>

      </div>
    </div>
  );
}