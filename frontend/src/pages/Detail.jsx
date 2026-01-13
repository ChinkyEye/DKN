import React, { useState, useEffect } from "react";
import aboutImg from "../assets/images/about.png";
import { useNavigate } from "react-router-dom";
import axios from 'axios'

const Detail = () => {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/detail`)
      .then((res) => {
        setData(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="table-responsive">
      <table className="table table-bordered table-hover table-sm">
        <thead className="bg-dark">
          <tr>
            <th scope="col">SN</th>
            <th scope="col">Title</th>
            <th scope="col">Description</th>
            <th scope="col">Created By</th>
            <th scope="col">Updated By</th>
            <th className="text-center">Action</th>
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
                <td>{item.created_by_name}</td>
                <td>{item.updated_by_name || "N/A"}</td>
                <td className="text-center">
                  <button
                    className="btn btn-sm btn-warning rounded-0"
                    onClick={() => navigate(`/detail/edit/${item.id}`)}
                  >
                    Edit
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



export default Detail;
