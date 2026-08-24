import React from 'react';
import { NavLink } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav className="navbar">
      <NavLink to="/" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>HomePage</NavLink>
      <NavLink to="/restaurants" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Restaurants</NavLink>
      <NavLink to="/order" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Order</NavLink>
      <NavLink to="/admin" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>Admin Panel</NavLink>
    </nav>
  );
};

export default Navigation;
