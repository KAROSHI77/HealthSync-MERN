import React from "react";
import "../styles/global.css";

export default function ActivityCard({ type, duration, calories }){
  return (
    <div className="card">
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
        <div>
          <h3 style={{margin:0}}>{type}</h3>
          <div style={{color:'var(--muted)', fontSize:13}}>Duration: {duration} min</div>
        </div>
        <div style={{background:'linear-gradient(90deg,#fff, rgba(255,255,255,0.6))', padding:'8px 12px', borderRadius:12, fontWeight:700}}>
          {calories || 0} kcal
        </div>
      </div>
    </div>
  );
}
