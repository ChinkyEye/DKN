import React from "react";
import { NavLink } from "react-router-dom";
import "./Sidebar.css";


const SidebarComponent = () => {
  return (
    <div className="sidebar">
      <NavLink to="/home" className="sidebar-title-link">
        <h5 className="sidebar-title">Menu</h5>
      </NavLink>

      <NavLink to="/detail" className="sidebar-link">
        <i class="fa-solid fa-database"></i>
        Detail
      </NavLink>

      <NavLink to="/information" className="sidebar-link">
        <i className="fa-solid fa-circle-info"></i>
        Information
      </NavLink>

    </div>
  );
};

export default SidebarComponent;
