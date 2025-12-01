import React, { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import { Link, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import { useDispatch } from 'react-redux';
import { setCurrentUser } from '../redux/action';
import axios from 'axios';

const Login = () => {
    const dispatch = useDispatch();
    const [user, setUser] = useState({ username: "", password: "" });
    const navigate = useNavigate();

    const LOGIN_PAGE = "http://localhost:1500/login";

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const result = await axios.post(LOGIN_PAGE, { 
                username: user.username,
                password: user.password 
            });
            
    
            console.log(result.data);
            if (result.data.success) {
                dispatch(setCurrentUser(result.data.user.username));
                localStorage.setItem('username', result.data.user.username);
                console.log(localStorage);
                navigate('/home');
            } else {
                alert(result.data.message);
            }
        } catch (error) {
            console.error('Error logging in:', error.response ? error.response.data : error.message);
            alert('Login failed. Please check your credentials.');
        }
    };

    // useEffect to check if username is stored in localStorage
 

    return (
        <div className="container d-flex justify-content-center align-items-center vh-100">
            <div className="card p-4" style={{ width: '400px' }}>
                <h2 className="text-center mb-4">Welcome</h2>
                <Form onSubmit={handleSubmit}>
                    <Form.Group className="mb-3" controlId="formBasicUsername">
                        <Form.Label>Username</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Enter username"
                            required
                            value={user.username}
                            onChange={(e) => setUser({ ...user, username: e.target.value })}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="formBasicPassword">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            type="password"
                            placeholder="Enter password"
                            required
                            value={user.password}
                            onChange={(e) => setUser({ ...user, password: e.target.value })}
                        />
                    </Form.Group>

                    <Button
                        variant="primary"
                        type="submit"
                        className="w-100 mb-3"
                    >
                        Login
                    </Button>
                </Form>
                <Link to='/signup' className="btn btn-link">
                    Don't have an account? Register
                </Link>
            </div>
        </div>
    );
};

export default Login;
