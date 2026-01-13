import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Validation from './LoginValidation';
import axios from 'axios';


function Login() {

    const [values, setValues] = useState({
        email: '',
        password: ''
    })

    const navigate = useNavigate();

    const [errors, setErrors] = useState({})

    const handleInput = (event) => {
        setValues(prev => ({ ...prev, [event.target.name]: [event.target.value] }))
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        const err = Validation(values);
        setErrors(err);
        if (err.email === "" && err.password === "") {
            axios.post(`http://localhost:5000/login`, values)
                .then(res => {
                    console.log(res)
                    if (res.data.status === "Success") {

                        const role = res.data.user.role === 1 ? "admin" : "user";

                        localStorage.setItem("userId", res.data.user.id);
                        localStorage.setItem("token", res.data.token);
                        // localStorage.setItem("roleof", res.data.user.role === 1 ? "admin" : "user");
                        // localStorage.setItem("roleof",  res.data.user.role);
                        alert("Success");
                        localStorage.setItem("role", role);

                        if (role === "admin") {
                            navigate("/admin");
                        } else {
                            navigate("/home");
                        }

                        navigate('/home')
                    } else {
                        alert("Failed")
                    }
                })
                .catch(err => console.log(err));

        }
    }

    return (

        <div className="d-flex flex-column justify-content-center align-items-center bg-secondary vh-100">
            <h3 className="text-center fw-bold mb-4 text-light-emphasis">
                Digital Knowledge Network
            </h3>
            <div className="bg-white p-4 rounded w-25 shadow">
                <h3 className="text-center mb-3">Login</h3>
                <form onSubmit={handleSubmit}> {/* Email */}
                    <div className="mb-3">
                        <input type="email" name="email" placeholder="Enter Email Address" onChange={handleInput} className="form-control rounded-2" /> {errors.email && <span className="text-danger">{errors.email}</span>}
                    </div> {/* Password */}
                    <div className="mb-3">
                        <input type="password" name="password" placeholder="Enter Password" onChange={handleInput} className="form-control rounded-2" /> {errors.password && <span className="text-danger">{errors.password}</span>}
                    </div> {/* Login Button */}
                    <button type="submit" className="btn btn-primary w-100 rounded-2"> <strong>Log In</strong> </button>
                    <p className="text-center mt-2 mb-1">or</p> {/* Signup Link */}

                    <div className="d-flex justify-content-center mt-3">
                        <Link to="/signup" className="btn btn-success border w-500 rounded-2 text-decoration-none" >Create new account </Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Login
