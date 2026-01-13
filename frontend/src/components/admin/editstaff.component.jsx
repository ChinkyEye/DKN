import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import Validation from "./StaffValidation";

export default function EditStaff() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone_no: "",
    region: "",
    position: "",
  });

  const [errors, setErrors] = useState({});

  // Fetch staff by ID
  useEffect(() => {
    axios
      .get(`http://localhost:5000/staff/edit/${id}`)
      .then((res) => {
        console.log(res);
        setFormData({
          name: res.data.name,
          email: res.data.email,
          phone_no: res.data.password, // phone_no stored as password
          region: res.data.region,
          position: res.data.position,
        });
      })
      .catch((err) => {
        console.error(err);
        alert("Failed to load staff details");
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
    const err = Validation(formData);
    setErrors(err);

    if (Object.keys(err).length > 0) return;

    axios
      .put(`http://localhost:5000/staff/update/${id}`, formData)
      .then((res) => {
        if (res.data === "Success") {
          alert("Staff updated successfully");
          navigate("/staff");
        } else {
          alert("Update failed");
        }
      })
      .catch((err) => {
        console.error(err);
        alert("Server error");
      });
  };

  return (
    <div className="container justify-content-center align-items-center">
      <div className="card shadow-sm" style={{ maxWidth: "420px" }}>
        <div className="card-body">
          <h5 className="card-title mb-4">Edit Staff</h5>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control"
              />
              {errors.email && (
                <span className="text-danger">{errors.email}</span>
              )}
            </div>

            <div className="mb-3">
              <label className="form-label">Phone No.</label>
              <input
                type="text"
                name="phone_no"
                value={formData.phone_no}
                onChange={handleChange}
                className="form-control"
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Region</label>
              <select
                name="region"
                value={formData.region}
                onChange={handleChange}
                className="form-select"
              >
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
              >
                <option value="Senior Consultant">Senior Consultant</option>
                <option value="Junior Consultant">Junior Consultant</option>
                <option value="Knowledge Champion">Knowledge Champion</option>
                <option value="Leadership">Leadership</option>
              </select>
            </div>

            <button className="btn btn-primary w-100" type="submit">
              Update
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
