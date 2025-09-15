import React, { useEffect, useState } from 'react';
import axios from 'axios';

export default function Stores(){
  const [stores,setStores]=useState([]);
  const [q,setQ]=useState('');
  const [score,setScore]=useState(5);
  const [selectedStore,setSelectedStore]=useState(null);

  const fetch = async () => {
    const token = localStorage.getItem('token');
    const res = await axios.get('http://localhost:5000/api/stores', { headers: { Authorization: 'Bearer '+token }});
    setStores(res.data);
  };
  useEffect(()=>{ fetch(); },[]);

  const submitRating = async (storeId) => {
    const token = localStorage.getItem('token');
    await axios.post('http://localhost:5000/api/ratings', { storeId, score }, { headers: { Authorization: 'Bearer '+token }});
    alert('Rating submitted');
    fetch();
  };

  const filtered = stores.filter(s => s.name.toLowerCase().includes(q.toLowerCase()) || s.address?.toLowerCase().includes(q.toLowerCase()));

  return (
    <div>
      <div style={{display:'flex', gap:12, marginBottom:12}}>
        <input className="input" placeholder="Search by name or address" value={q} onChange={e=>setQ(e.target.value)} />
      </div>
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:20}}>
        {filtered.map(s => (
          <div key={s.id} className="card">
            <h3>{s.name}</h3>
            <p style={{color:'#6b7280'}}>{s.address}</p>
            <p>Avg Rating: <strong>{s.avgRating}</strong></p>
            <div style={{marginTop:10}}>
              <select value={score} onChange={e=>setScore(Number(e.target.value))} style={{padding:8, borderRadius:6}}>
                {[5,4,3,2,1].map(n=> <option key={n} value={n}>{n} stars</option>)}
              </select>
              <button onClick={()=>{ submitRating(s.id) }} className="button" style={{marginLeft:12}}>Submit Rating</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
