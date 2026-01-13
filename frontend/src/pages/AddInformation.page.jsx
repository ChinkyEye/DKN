import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom'
import Validation from '../SignupValidation';
import axios from 'axios'



export default function UserForm() {

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    // agree: false,
    region: "",
  });

  const navigate = useNavigate();
  
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const [errors, setErrors] = useState({})

  const handleSubmit = (event) => {
    event.preventDefault();
    const err = Validation(formData);
    setErrors(err);
    const userId = localStorage.getItem("userId");
    axios.post(`http://localhost:5000/information/store`, {
    ...formData,
    created_by: userId,
  })
      .then((res) => {
        console.log(res)
        if (res.data === "Success") {
          alert("Information Added successfully");
          navigate("/information");
        } else {
          alert("Failed.");
        }
      })
      .catch((err) => {
        console.error(err);
      });

  }

  return (
    <div className="container justify-content-center align-items-center">
      <div className="card shadow-sm" style={{ maxWidth: "420px", width: "100%" }}>
        <div className="card-body">
          <h5 className="card-title mb-4">User Form</h5>

          <form onSubmit={handleSubmit}>
            {/* Title */}
            <div className="mb-3">
              <label className="form-label">Title</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter your Title"
                required
              />
            </div>

            {/* Description */}
            <div className="mb-3">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="form-control"
                rows="3"
                placeholder="Write a short description"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Region</label>
              <input
                type="text"
                name="region"
                value={formData.region}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter your Region"
                required
              />
            </div>

            {/* <div className="form-check mb-3">
              <input
                className="form-check-input"
                type="checkbox"
                name="agree"
                checked={formData.agree}
                onChange={handleChange}
                id="agree"
              />
              <label className="form-check-label" htmlFor="agree">
                I agree to the terms
              </label>
            </div> */}

            <button type="submit" className="btn btn-primary w-100">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
