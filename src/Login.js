import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; 
import './Login.css'; 
import meijer_logo from './assets/meijer_logo.png';
import {fetchcartItems} from './services/CartItem';

function Login() {
    const [email, setEmail] = useState(''); // Changed username to email for consistency
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [userName, setUserName] = useState(''); // State to hold the user's name

    const navigate = useNavigate(); 

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            setError('Please enter both email and password.');
            return;
        }

        try {
            // Use the correct backend URL with the appropriate port
            const response = await fetch('http://localhost:5293/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }), // Send email instead of username
            });

            const data = await response.json();
            console.log("Data: ", data);
            if (response.ok) { // Check if the response was successful
                setUserName(data.firstName); // Capture the user's first name
                localStorage.setItem('userName', data.firstName); // Save username to localStorage
                // var store = data.nearestStore; 
                // localStorage.setItem('address_Store', data.);
                localStorage.setItem("city", data.nearestStore.city);
                localStorage.setItem("state", data.nearestStore.state);
                localStorage.setItem("store_Address", data.nearestStore.store_Address);
                localStorage.setItem("zipcode", data.nearestStore.zipcode);

                localStorage.setItem("customerID", data.customerID);

                console.log("zipcode: ", data.nearestStore.zipcode);
                alert(`Login successful! Welcome, ${data.firstName}`); // Greet the user
                navigate('/mPerks'); // Redirect to mPerks page on successful login

                if (data.customerID)
                {
                    fetchcartItems(data.customerID);
                }
                

            } else {
                setError(data.message || 'Invalid credentials. Please try again.'); // Show the error message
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
                        value={email} // Updated field name to email
                        onChange={(e) => setEmail(e.target.value)} // Update email state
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
            <div className="error-checking">
                <p>
                   <Link to="/ForgotPassword" className="forgot-page-nav">
                        Forgot password?
                   </Link> 
                </p>
            </div>
        </div>
    );
}

export default Login;
