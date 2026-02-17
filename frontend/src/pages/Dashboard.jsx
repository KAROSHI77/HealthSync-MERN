import React, { useEffect, useState } from "react";
import api from "../api";
import "../styles/global.css";

export default function Dashboard(){
  const [activities,setActivities] = useState([]);
  const [meals,setMeals] = useState([]);

  useEffect(()=>{
    (async()=>{
      try{ const a = await api.get("/activity"); const m = await api.get("/diet"); setActivities(a.data); setMeals(m.data); }catch(e){}
    })()
  },[]);

  const totalCalories = activities.reduce((s,n)=> s + (Number(n.calories)||0), 0);

  return (
    <div className="app-wrapper">
      <h2 className="h1">Dashboard</h2>

      <div className="stats">
        <div className="stat card">
          <div className="small-muted">Workouts</div>
          <h3>{activities.length}</h3>
        </div>
        <div className="stat card">
          <div className="small-muted">Meals Logged</div>
          <h3>{meals.length}</h3>
        </div>
        <div className="stat card">
          <div className="small-muted">Calories Burned</div>
          <h3>{totalCalories}</h3>
        </div>
      </div>

      <div style={{marginTop:16}}>
        <h3 className="h2">Recent Activities</h3>
        <div className="grid">
          {activities.length===0 ? <div className="card">No activities</div> : activities.slice(0,4).map(a=> <div key={a._id} className="card"><strong>{a.type}</strong><div className="small-muted">{a.duration} min</div></div>)}
        </div>
      </div>
    </div>
  );
}
