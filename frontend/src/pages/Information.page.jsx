import React, { useState, useEffect } from "react";
import aboutImg from "../assets/images/about.png";
import { useNavigate } from "react-router-dom";
import axios from 'axios'



const InformationPage = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userId = localStorage.getItem("userId");
    axios
      .get(`http://localhost:5000/information`, {
        headers: {
          userId: userId,
        },
      })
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
      .delete(`http://localhost:5000/information/delete/${id}`)
      .then((res) => {
        alert("Deleted successfully");
        setData((prevData) => prevData.filter(item => item.id !== id));
      })
      .catch((err) => {
        console.error(err);
        alert("Delete failed");
      });
  };

  return (
    <div className="table-responsive">
      {/* 🔹 Add Button */}
      <div className="d-flex justify-content-start mb-3">
        <button className="btn btn-sm btn-info text-capitalize rounded-0" onClick={() => navigate("/information/add")}>
          <i className="fa-solid fa-plus"></i>
          Add Information
        </button>
      </div>
      <table className="table table-bordered table-hover m-0 table-sm">
        <thead className="bg-dark">
          <tr>
            <th scope="col">SN</th>
            <th scope="col">Title</th>
            <th scope="col">Description</th>
            <th scope="col">Region</th>
            <th scope="col">Updated By</th>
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
                {/* <td>
                  <img
                    src={aboutImg}
                    alt="logo"
                    width="40"
                    height="40"
                  />
                </td> */}
                <td>{item.title}</td>
                <td>{item.description}</td>
                <td>{item.region}</td>
                {/* <td>{item.user_id}</td> */}
                <td>{item.updated_by_name || "N/A"}</td>
                <td className="d-flex gap-1">
                  <button
                    className="btn btn-sm btn-warning rounded-0"
                    onClick={() => navigate(`/information/edit/${item.id}`)}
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



export default InformationPage;
