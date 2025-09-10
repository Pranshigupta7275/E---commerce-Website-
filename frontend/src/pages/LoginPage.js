import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './LoginPage.css'; // Make sure you have this CSS file

const LoginPage = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    // 1. Add state to hold the error message
    const [error, setError] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null); // Clear previous errors
        try {
            // 2. Wrap the login call in a try...catch block
            await login(email, password);
        } catch (err) {
            // 3. Set the error message from the backend response
            setError(err.response.data.msg || 'An unknown error occurred.');
        }
    };

    return (
        <div className="login-container">
            <form onSubmit={handleSubmit} className="login-form">
                <h3>Login to your account</h3>
                
                {/* 4. Display the error message if it exists */}
                {error && <p className="error-message">{error}</p>}
                
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email" id="email" placeholder="Email"
                        value={email} onChange={(e) => setEmail(e.target.value)} required
                    />
                </div>
                <div className="input-group">
                    <label htmlFor="password">Password</label>
                    <input
                        type="password" id="password" placeholder="Password"
                        value={password} onChange={(e) => setPassword(e.target.value)} required
                    />
                </div>
                <button type="submit" className="login-button">Login</button>
            </form>
        </div>
    );
};

export default LoginPage;