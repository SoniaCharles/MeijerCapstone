import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; 
import './Login.css'; 
import meijer_logo from './assets/meijer_logo.png'

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [userName, setUserName] = useState(''); // State to hold the user's name
    
    const navigate = useNavigate(); 

const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
        setError('Please enter both username and password.');
        return;
    }

    try {
        const response = await fetch('/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ username, password }),
        });

        const data = await response.json();

        if (data.success) {
            setUserName(data.firstName); // Capture the user's full name
            localStorage.setItem('userName', data.firstName); // Save username to localStorage
            alert(`Login successful! Welcome, ${data.firstName}`); // Greet the user
            navigate('/mPerks'); // Redirect to mPerks page on successful login
        } else {
            setError(data.message); // Show the error message returned from the server
        }
    } catch (err) {
        console.error('Error during login:', err);
        setError('An error occurred during login.');
    }
};

    
    return (
        <div className="login-container">
            <img src={meijer_logo} alt="meijer logo" /> 
            <h2>Sign in</h2>
            <form onSubmit={handleLogin}>
                <div className="input-group">
                    <label>Email Address</label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        placeholder="Enter your email address"
                        required
                    />
                </div>
                <div className="input-group">
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        required
                    />
                </div>
                {error && <p className="error-message">{error}</p>}
                <button type="submit">Login</button>
            </form>
            <div className="error-checking" >
                <p>
                   <Link to="/ForgotPassword" class="forgot-page-nav">
                        <p>Forgot password?</p>
                   </Link> 
                </p>
            </div>
        </div>

    );
}

export default Login;
