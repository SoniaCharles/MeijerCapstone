import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; 
import './Login.css'; 
import meijer_logo from './assets/meijer_logo.png';
import {fetchcartItems} from './services/CartItem';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [userName, setUserName] = useState('');

    const navigate = useNavigate(); 

    const handleLogin = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            setError('Please enter both email and password.');
            return;
        }

        try {
<<<<<<< HEAD
            // Use the correct backend URL with the appropriate port
            const response = await fetch('https://mperks-simplygive24-backend-atekbqh6gwdkgffj.eastus2-01.azurewebsites.net/api/login', {
=======
            const response = await fetch('http://localhost:5293/api/login', {
>>>>>>> main
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();
            // console.log("Data: ", data);
            if (response.ok) {
                console.log("login.js customerid:",data.customerID);
                setUserName(data.firstName);
                localStorage.setItem('userName', data.firstName);
                

                // Save nearest store details to localStorage
                if (data.nearestStore) {
                    localStorage.setItem("store_StreetName", data.nearestStore.street_Name);
                    localStorage.setItem('store_City', data.nearestStore.city);
                    localStorage.setItem("store_State", data.nearestStore.state);
                    localStorage.setItem("store_ZipCode", data.nearestStore.zip_Code);
                }

                if (data.customerID)
                {
                    localStorage.setItem('customerID', data.customerID);
                }
                

                alert(`Login successful! Welcome, ${data.firstName}`);
                navigate('/mPerks');
            } else {
                setError(data.message || 'Invalid credentials. Please try again.');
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
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="input-group">
                    <label>Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                {error && <p className="error">{error}</p>}
                <button type="submit">Login</button>
                <div className="register-link">
                    <p>New here? <Link to="/register">Register now</Link></p>
                </div>
            </form>
        </div>
    );
}

export default Login;
