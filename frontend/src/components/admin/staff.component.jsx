import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from 'axios'



const Staff = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/staff`)
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete?")) return;

    axios
      .delete(`http://localhost:5000/staff/delete/${id}`)
      .then((res) => {
        alert("Deleted successfully");

        // Remove item from UI without refresh
        setData((prevData) => prevData.filter(item => item.id !== id));
      })
      .catch((err) => {
        console.error(err);
        alert("Delete failed");
      });
  };

  return (
    <div className="table-responsive">
      <div className="d-flex justify-content-start mb-3">
        <button className="btn btn-sm btn-info text-capitalize rounded-0" onClick={() => navigate("/staff/add")}>
          <i className="fa-solid fa-plus"></i>
          Add Staff
        </button>
      </div>
      <table className="table table-bordered table-hover m-0 table-sm">
        <thead className="bg-dark">
          <tr>
            <th scope="col">SN</th>
            <th scope="col">Full Name</th>
            <th scope="col">Email</th>
            <th scope="col">Password</th>
            <th scope="col">Region</th>
            <th scope="col">Position</th>
            <th scope="col">Action</th>
          </tr>
        </thead>
        <tbody className="table-group-divider">
          {loading ? (
            <tr>
              <td colSpan="7" className="text-center">
                Loading...
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td colSpan="7" className="text-center">
                No data found
              </td>
            </tr>
          ) : (
            data.map((item, index) => (
              <tr key={item.id}>
                <th scope="row">{index + 1}</th>
                <td>{item.name}</td>
                <td>{item.email}</td>
                <td>{item.password}</td>
                <td>{item.region}</td>
                <td>{item.position}</td>
                <td className="d-flex gap-1">
                  <button
                    className="btn btn-sm btn-warning rounded-0"
                    onClick={() => navigate(`/staff/edit/${item.id}`)}
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-sm btn-danger rounded-0"
                    onClick={() => handleDelete(item.id)}
                  >
                    Delete
                  </button>
                </td>


              </tr>
            ))
          )}
        </tbody>

      </table>
    </div>

  );
};



export default Staff;
