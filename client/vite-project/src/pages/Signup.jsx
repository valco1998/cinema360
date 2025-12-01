import React, { useState } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { useDispatch } from 'react-redux';
import { addUser } from '../redux/action';
import axios from 'axios';

const Signup = () => {
  const dispatch = useDispatch();
  const [user, setUser] = useState({ username: "", password: "", fullname: "" });
  const navigate = useNavigate();

  const USER_URL = "http://127.0.0.1:1500/signup";

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post(USER_URL, {
        username: user.username,
        password: user.password,
        fullname: user.fullname
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });
      console.log('User registered:', response.data);
      dispatch(addUser(response.data)); // השתמש ב-addUser כאן
      navigate('/login');
    } catch (error) {
      console.error('Error adding user:', error.response ? error.response.data : error.message);
      alert('Invalid username or password. Please try again.');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser(prevUser => ({
      ...prevUser,
      [name]: value
    }));
  };

  return (
    <div className="container d-flex justify-content-center align-items-center vh-100">
      <div className="card p-4" style={{ width: '400px' }}>
        <h2 className="text-center mb-4">Welcome</h2>
        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3" controlId="formBasicUsername">
            <Form.Label>Username</Form.Label>
            <Form.Control
              type="text"
              name="username"
              placeholder="Enter username"
              value={user.username}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicFullName">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              type="text"
              name="fullname"
              placeholder="Enter full name"
              value={user.fullname}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3" controlId="formBasicPassword">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              name="password"
              placeholder="Enter password"
              value={user.password}
              onChange={handleChange}
              required
            />
          </Form.Group>

          <Button
            variant="primary"
            type="submit"
            className="w-100 mb-3"
          >
            Register
          </Button>
        </Form>
        <Link to='/login' className="btn btn-link">
          Login
        </Link>
      </div>
    </div>
  );
};

export default Signup;
