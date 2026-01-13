import React , { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Validation from './SignupValidation';
import axios from 'axios'


function Signup() {
    const [values, setValues] = useState({
        name: '',
        email: '',
        password: ''
    })

    const [errors, setErrors] = useState({})

    const navigate = useNavigate();

    const handleInput = (event) => {
        setValues(prev => ({...prev, [event.target.name]: [event.target.value]}))
    }

    const handleSubmit = (event) => {
        event.preventDefault();
        const err = Validation(values);
        setErrors(err);
        if(err.name === "" && err.email === "" && err.password === "") {
            axios.post(`http://localhost:5000/signup`, values)
            .then(res => {
                if(res.data === "Success"){
                    alert('User registered successfully');
                    navigate('/');
                }else{
                    alert('Failed.')
                }
            })
            .catch(err => console.log(err));
        }
    }


  return (
    <div className='d-flex flex-column justify-content-center align-items-center bg-secondary vh-100'>
        <h3 className="text-center fw-bold mb-4 text-light-emphasis">
        Digital Knowledge Network
        </h3>
        <div className='bg-white p-3 rounded w-25'>
            <h4 className="text-center mb-3">Sign-Up</h4> 
            <form action="" onSubmit={handleSubmit}>
                <div className='mb-3'>
                    <label htmlFor="name" className='text-left'><strong>Name</strong></label>
                    <input type="text" name="name" placeholder='Enter Name' onChange={handleInput} className='form-control rounded-0'/>
                    {errors.name && <span className='text-danger'>{errors.name}</span>}
                </div>
                <div className='mb-3'>
                    <label htmlFor="email" className='text-left'><strong>Email</strong></label>
                    <input type="email" name="email" placeholder='Enter Email' onChange={handleInput} className='form-control rounded-0'/>
                    {errors.email && <span className='text-danger'>{errors.email}</span>}
                </div>
                <div className='mb-3'>
                    <label htmlFor="password" className='text-left'><strong>Password</strong></label>
                    <input type="password" name="password" placeholder='Enter Password' onChange={handleInput} className='form-control rounded-0'/>
                    {errors.password && <span className='text-danger'>{errors.password}</span>}
                </div>
                <button type='submit' className='btn btn-success w-100'><strong>Sign Up</strong></button>
                <p></p>
                <Link to="/" className='btn btn-default border w-100 bg-light rounded-0 text-decoration-none'>Already have an account</Link>
            </form>
        </div>
      
    </div>
  )
}

export default Signup
