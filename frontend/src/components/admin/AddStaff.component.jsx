import { useState } from "react";
import { Link, useNavigate } from 'react-router-dom'
import Validation from './StaffValidation';
import axios from 'axios'



export default function UserForm() {

  const [formData, setFormData] = useState({
    name: "",
    region: "",
    phone_no: "",
    email:"",
    position: "",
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
    axios.post(`http://localhost:5000/staff/store`, formData)
      .then((res) => {
        console.log(res)
        if (res.data === "Success") {
          alert("Staff Added successfully");
          navigate("/staff");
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
          <h5 className="card-title mb-4">Add Staff</h5>

          <form onSubmit={handleSubmit}>
            {/* Title */}
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                placeholder="Enter your full name"
                required
              />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                placeholder="Enter Email Address"
                onChange={handleChange}
                className="form-control rounded-2" />
              {errors.email && <span className="text-danger">{errors.email}</span>}
            </div>
            <div className="mb-3">
              <label className="form-label">Phone No.</label>
              <input
                type="text"
                name="phone_no"
                value={formData.phone_no}
                placeholder="Enter Your Phone Number"
                onChange={handleChange}
                className="form-control rounded-2" />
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
                <option value="" disabled>
                  Select Region
                </option>
                <option value="Asia">Asia</option>
                <option value="Europe">Europe</option>
                <option value="Africa">Africa</option>
                <option value="America">America</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">Position</label>
              <select
                name="position"
                value={formData.position}
                onChange={handleChange}
                className="form-select"
                required
              >
                <option value="" disabled>
                  Select Position
                </option>
                <option value="Senior Consultant">Senior Consultant</option>
                <option value="Junior Consultant">Junior Consultant</option>
                <option value="Knowledge Champion">Knowledge Champion</option>
                <option value="Leadership">Leadership</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary w-100">
              Submit
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
