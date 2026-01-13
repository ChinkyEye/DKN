import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";


const SidebarComponent = () => {
  return (
    <div className="sidebar">
      {/* <h5 className="sidebar-title">Menu</h5> */}
      <NavLink to="/admin" className="sidebar-title-link">
        <h5 className="sidebar-title">Menu</h5>
      </NavLink>
      <NavLink to="/region" className="sidebar-link">
        {/* <i className="fa-solid fa-user"></i> */}
        <i class="fa-solid fa-chart-area"></i>
        Region
      </NavLink>
      <NavLink to="/staff" className="sidebar-link">
        <i className="fa-solid fa-user"></i>
        Staff
      </NavLink>

    </div>
  );
};

export default SidebarComponent;
