import React from 'react';
import { useState, useNavigate } from 'react';
import './Login.css'; 



function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    
    const navigate = useNavigate(); 

    // Simulated login function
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
                alert('Login successful! Username: ' + username);
                navigate('/');  // Redirect to home page on successful login
            } else {
                setError(data.message);  // Show the error message returned from the server
            }
        } catch (err) {
            console.error('Error during login:', err);
            setError('An error occurred during login.');
        }
    };
    

    return (
        <div className="login-container">
            <h2>Login</h2>
            <form>
                <div className="input-group">
                    <label>Email</label>
                    <input
                        type="text"
                        placeholder="Enter your username"
                        required
                    />
                </div>
                <div className="input-group">
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        required
                    />
                </div>
                <button type="submit">Login</button>
            </form>
        </div>
    );
}

export default Login;

//source: https://blog.logrocket.com/authentication-react-router-v6/