// src/components/Sidebar.js
import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div className="bg-light border" style={{ width: '250px' }}>
      <ul className="list-group list-group-flush">
        <li className="list-group-item">
          <Link to="/" className="text-decoration-none">Home</Link>
        </li>
        <li className="list-group-item">
          <Link to="/wallet" className="text-decoration-none">Wallet</Link>
        </li>
        <li className="list-group-item">
          <Link to="/payments" className="text-decoration-none">Payments</Link>
        </li>
        <li className="list-group-item">
          <Link to="/recharge" className="text-decoration-none">Mobile Recharge</Link>
        </li>
        <li className="list-group-item">
          <Link to="/bills" className="text-decoration-none">Bills</Link>
        </li>
        <li className="list-group-item">
          <Link to="/profile" className="text-decoration-none">Profile</Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;