import React from 'react';
import { Link } from 'react-router-dom';

export default function Home(){
  return (
    <div style={{display:'flex', gap:40, alignItems:'center'}}>
      <div style={{flex:1}}>
        <h1 style={{fontSize:48, color:'#0f172a'}}>Rate Local Stores You Love</h1>
        <p style={{color:'#475569'}}>Discover, rate, and review local stores. Built for the Roxiler Internship Challenge.</p>
        <div style={{marginTop:20}}>
          <Link to="/stores" className="button" style={{marginRight:12}}>Get Started</Link>
          <Link to="/login" style={{padding:'10px 16px', borderRadius:8, border:'1px solid #d1d5db'}}>Login</Link>
        </div>
      </div>
      <div style={{flex:1}}>
        <div className="card" style={{height:320, display:'flex', alignItems:'center', justifyContent:'center'}}>
          <img src="https://i.imgur.com/3Gk0ZQh.png" alt="rating" style={{maxWidth:'100%', maxHeight:280}}/>
        </div>
      </div>
    </div>
  );
}
