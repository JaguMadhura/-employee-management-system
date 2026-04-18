import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Pointing to your AuthController in Spring Boot
        axios.post("http://localhost:8080/api/auth/login", { username, password })
            .then(res => {
                // Save session info
                localStorage.setItem("role", res.data.role);
                localStorage.setItem("username", res.data.username);
                localStorage.setItem("isLoggedIn", "true");
                
                // Redirect to Dashboard
                navigate("/");
            })
            .catch(() => {
                alert("Invalid Credentials! Try: admin/admin123 or user1/user123");
            });
    };

    return (
        <div className="login-container">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-5 col-lg-4">
                        <div className="glass-card p-5 text-center border-0 shadow-lg">
                            <div className="mb-4">
                                <div className="bg-primary bg-opacity-10 d-inline-block p-4 rounded-circle mb-3">
                                    <i className="bi bi-person-badge-fill text-primary fs-1"></i>
                                </div>
                                <h2 className="fw-bold text-dark">EMS Portal</h2>
                                <p className="text-muted small">Access your staff dashboard</p>
                            </div>

                            <form onSubmit={handleLogin}>
                                <div className="form-group mb-3 text-start">
                                    <label className="small fw-bold text-muted ms-1">Username</label>
                                    <input 
                                        type="text" 
                                        className="form-control form-control-lg border-0 shadow-sm" 
                                        placeholder="Enter username"
                                        style={{borderRadius: '12px', fontSize: '1rem'}}
                                        onChange={e => setUsername(e.target.value)} 
                                        required 
                                    />
                                </div>
                                <div className="form-group mb-4 text-start">
                                    <label className="small fw-bold text-muted ms-1">Password</label>
                                    <input 
                                        type="password" 
                                        className="form-control form-control-lg border-0 shadow-sm" 
                                        placeholder="••••••••"
                                        style={{borderRadius: '12px', fontSize: '1rem'}}
                                        onChange={e => setPassword(e.target.value)} 
                                        required 
                                    />
                                </div>
                                <button className="btn btn-primary w-100 py-3 shadow-lg fw-bold">
                                    Sign In <i className="bi bi-arrow-right ms-2"></i>
                                </button>
                            </form>
                            
                            <div className="mt-4 pt-2 border-top border-light">
                                <p className="small text-muted mb-0">System Version 2.0.4</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;