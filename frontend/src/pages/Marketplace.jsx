import React, { useEffect, useState } from "react";
import api from "../api";
import "../styles/global.css";

export default function Marketplace(){
  const [products,setProducts] = useState([]);

  useEffect(()=>{ api.get("/products").then(r=>setProducts(r.data)).catch(()=>{}); },[]);

  return (
    <div className="app-wrapper">
      <h2 className="h1">Marketplace</h2>

      <div className="grid">
        {products.length===0 && <div className="card">No products yet.</div>}
        {products.map(p => (
          <div className="card product-card" key={p._id}>
            <h3 style={{margin:0}}>{p.name}</h3>
            <div className="small-muted">{p.description || "Quality wellness product"}</div>
            <div style={{marginTop:12, display:'flex', justifyContent:'space-between', alignItems:'center', width:'100%'}}>
              <div className="product-price">₹{p.price}</div>
              <button className="btn-primary" style={{width:120}}>Add to Cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
