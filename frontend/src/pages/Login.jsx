import React, { useState } from "react";
import axios from "axios";
import "../styles/global.css";

export default function Login(){
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [loading,setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try{
      const res = await axios.post("http://localhost:5000/api/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      window.location.href = "/home";
    }catch(err){
      alert(err.response?.data?.msg || "Login failed");
      setLoading(false);
    }
  };

  return (
    <div className="app-wrapper">
      <div className="hero" style={{ background: "linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.02))" }}>
        <div className="glass" role="form" aria-labelledby="loginHeading">
          <h2 id="loginHeading">Welcome Back</h2>
          <p className="lead small-muted">Log in to continue your wellness journey</p>

          <form onSubmit={handleLogin}>
            <div className="form-row">
              <label style={{fontWeight:700}}>Email</label>
              <input className="input" type="email" required placeholder="Enter your email" value={email} onChange={e=>setEmail(e.target.value)} />
            </div>

            <div className="form-row">
              <label style={{fontWeight:700}}>Password</label>
              <input className="input" type="password" required placeholder="Enter your password" value={password} onChange={e=>setPassword(e.target.value)} />
            </div>

            <button className="btn-primary" type="submit" aria-busy={loading}>{loading ? "Please wait..." : "Login"}</button>
            <div className="small-muted">Don't have an account? Ask me to add Register page</div>
          </form>
        </div>
      </div>
    </div>
  );
}
