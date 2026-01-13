import React from "react";
import { useNavigate } from "react-router-dom";
import "./Header.css";

const Header = () => {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };
  return (
    <div className="d-flex p-3 border-bottom bg-white">
      <h4 className="mb-0">DKN</h4>

      <div className="ms-auto">
        <button className="btn btn-sm btn-danger" onClick={logout}>
          Logout
        </button>
      </div>
    </div>

  );
};

export default Header;
