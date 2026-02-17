import React, { useState, useEffect } from "react";
import api from "../api";
import "../styles/global.css";

export default function Diet(){
  const [meal, setMeal] = useState("");
  const [meals, setMeals] = useState([]);

  const load = async () => {
    try{ const res = await api.get("/diet"); setMeals(res.data); }catch(e){}
  };

  const add = async () => {
    if(!meal) return alert("Enter meal");
    try{ await api.post("/diet/add",{ name: meal, calories: 0, macros:{protein:0,carbs:0,fat:0}}); setMeal(""); load(); }catch(e){ alert("Error"); }
  };

  useEffect(()=>{ load(); },[]);

  return (
    <div className="app-wrapper">
      <h2 className="h1">Diet & Nutrition</h2>

      <div className="card" style={{display:'flex',gap:12,flexWrap:'wrap'}}>
        <input className="input" placeholder="Enter meal (e.g., Oats + Banana)" value={meal} onChange={e=>setMeal(e.target.value)} />
        <button className="btn-primary" onClick={add}>Add Meal</button>
      </div>

      <div className="grid">
        {meals.length===0 ? <div className="card">No meals yet.</div> : meals.map(m=> <div key={m._id} className="card"><strong>{m.name}</strong><div className="small-muted">{new Date(m.date).toLocaleString()}</div></div>)}
      </div>
    </div>
  );
}
