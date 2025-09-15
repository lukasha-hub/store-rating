import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Stores from './pages/Stores';

const App = () => {
  return (
    <BrowserRouter>
      <div>
        <nav style={{padding:20, background:'#fff', borderBottom:'1px solid #eee'}}>
          <div style={{maxWidth:1100, margin:'0 auto', display:'flex', justifyContent:'space-between', alignItems:'center'}}>
            <div style={{fontWeight:700, color:'#2f8f5b', fontSize:22}}>Roxiler Ratings</div>
            <div>
              <Link to="/" style={{marginRight:12}}>Home</Link>
              <Link to="/stores" style={{marginRight:12}}>Stores</Link>
              <Link to="/login">Login</Link>
            </div>
          </div>
        </nav>
        <div style={{maxWidth:1100, margin:'30px auto', padding:20}}>
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/login" element={<Login/>} />
            <Route path="/signup" element={<Signup/>} />
            <Route path="/stores" element={<Stores/>} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;
