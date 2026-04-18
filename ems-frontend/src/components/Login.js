import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8080/api/auth/login", { username, password })
        .then(res => {
            localStorage.setItem("role", res.data.role);
            localStorage.setItem("username", res.data.username); // <--- ADD THIS LINE
            localStorage.setItem("isLoggedIn", "true");
            navigate("/");
        })
        .catch(() => alert("Wrong username or password"));
};

    return (
        <div className="container mt-5">
            <div className="card col-md-4 offset-md-4 p-4 shadow">
                <h2 className="text-center">EMS Login</h2>
                <form onSubmit={handleLogin}>
                    <input type="text" placeholder="Username" className="form-control mb-3" onChange={e => setUsername(e.target.value)} required />
                    <input type="password" placeholder="Password" className="form-control mb-3" onChange={e => setPassword(e.target.value)} required />
                    <button className="btn btn-primary w-100">Login</button>
                </form>
            </div>
        </div>
    );
};
export default Login;