import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

const EditInformation = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    region: "",
  });

  const [loading, setLoading] = useState(true);

  // Fetch information by ID
  useEffect(() => {
    axios
      .get(`http://localhost:5000/information/edit/${id}`)
      .then((res) => {
        setFormData({
          title: res.data.title,
          description: res.data.description,
          region: res.data.region,
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to load information");
        setLoading(false);
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const userId = localStorage.getItem("userId");
    axios
      .put(`http://localhost:5000/information/update/${id}`, {
    ...formData,
    updated_by: userId,
  })
      .then((res) => {
        if (res.data === "Success") {
          alert("Information updated successfully");
          navigate("/information");
        } else {
          alert("Update failed");
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Server error");
      });
  };

  if (loading) {
    return <p className="text-center">Loading...</p>;
  }

  return (
    <div className="container justify-content-center align-items-center">
      <div className="card shadow-sm" style={{ maxWidth: "420px" }}>
        <div className="card-body">
          <h5 className="card-title mb-4">Edit Information</h5>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="form-control"
                rows="3"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Region</label>
              <select
                name="region"
                value={formData.region}
                onChange={handleChange}
                className="form-select"
                required
              >
                <option value="">Select Region</option>
                <option value="Asia">Asia</option>
                <option value="Europe">Europe</option>
                <option value="Africa">Africa</option>
                <option value="America">America</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Update
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditInformation;
