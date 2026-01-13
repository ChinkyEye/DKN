import React, { useState } from "react";
import { useEffect } from "react";

const AdminHome = () => {

   const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const userId = localStorage.getItem("userId");
  const role = localStorage.getItem("roleof");

  return (
    <div className="container">
      <div className="row">
        <div className="col-12 text-center">
          <h1>Digital Knowledge Network</h1>
          <h4>Welcome to Admin Dashboard {userId} {role}</h4>
        </div>
      </div>

    </div>
  );
};

export default AdminHome;
