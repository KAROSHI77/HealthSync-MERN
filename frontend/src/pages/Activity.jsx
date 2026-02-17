import React, { useState, useEffect } from "react";
import api from "../api";
import ActivityCard from "../components/ActivityCard";
import "../styles/global.css";

export default function Activity(){
  const [data,setData] = useState({type:"", duration:"", calories:""});
  const [activities,setActivities] = useState([]);

  const load = async () => {
    try{ const res = await api.get("/activity"); setActivities(res.data); }catch(e){}
  };

  const add = async () => {
    if(!data.type || !data.duration) return alert("Fill fields");
    try{ await api.post("/activity/add", data); setData({type:"",duration:"",calories:""}); load(); }catch(e){ alert("Unable to add"); }
  };

  useEffect(()=>{ load(); },[]);

  return (
    <div className="app-wrapper">
      <h2 className="h1">Activity Tracker</h2>

      <div className="card" style={{display:'flex',gap:12,alignItems:'center',flexWrap:'wrap'}}>
        <input className="input" placeholder="Type (Running)" value={data.type} onChange={e=>setData({...data,type:e.target.value})} />
        <input className="input" placeholder="Duration (min)" value={data.duration} onChange={e=>setData({...data,duration:e.target.value})} />
        <input className="input" placeholder="Calories" value={data.calories} onChange={e=>setData({...data,calories:e.target.value})} />
        <button className="btn-primary" onClick={add}>Add</button>
      </div>

      <div className="grid">
        {activities.length===0 ? <div className="card">No activities yet.</div> : activities.map(a=> <ActivityCard key={a._id} {...a} />)}
      </div>
    </div>
  );
}
