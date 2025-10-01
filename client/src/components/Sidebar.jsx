import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { logout } from '../features/authSlice'; 

function Sidebar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());            
    navigate('/');                
  };

  return (
    <div className="bg-light p-3 vh-100" style={{ width: '250px' }}>
      <h4>Admin Panel</h4>
      <nav className="nav flex-column mt-4">
        <NavLink to="/users" className="nav-link">Users</NavLink>
        <NavLink to="/products" className="nav-link">Products</NavLink>
        <NavLink to="/orders" className="nav-link">Orders</NavLink>
        <button className="btn btn-outline-danger mt-4" onClick={handleLogout}>
          Logout
        </button>
      </nav>
    </div>
  );
}

export default Sidebar;
