import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const SignupPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { signup } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await signup(name, email, password);
        } catch (error) {
            console.error("Signup failed:", error);
        }
    };

    return (
        <div className="login-container">
            <form onSubmit={handleSubmit} className="login-form">
                <h3>Create a new account</h3>
                <div className="input-group">
                    <label htmlFor="name">Name</label>
                    <input
                        type="text" id="name" placeholder="Name"
                        value={name} onChange={(e) => setName(e.target.value)} required
                    />
                </div>
                <div className="input-group">
                    <label htmlFor="email">Email</label>
                    <input
                        type="email" id="email" placeholder="Email"
                        // FIX: Corrected 'e.taget' to 'e.target'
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
                <button type="submit" className="login-button">Sign Up</button>
            </form>
        </div>
    );
};
 
export default SignupPage;