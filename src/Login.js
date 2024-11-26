import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom'; 
import './Login.css'; 
import meijer_logo from './assets/meijer_logo.png';
import {fetchcartItems} from './services/CartItem';
import Swal from 'sweetalert2';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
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
            const response = await fetch('http://localhost:5293/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();
            if (response.ok) {
                setUserName(data.firstName);
                localStorage.setItem('userName', data.firstName);

                // Save nearest store details to localStorage
                if (data.nearestStore) {
                    localStorage.setItem("store_StreetName", data.nearestStore.street_Name);
                    localStorage.setItem('store_City', data.nearestStore.city);
                    localStorage.setItem("store_State", data.nearestStore.state);
                    localStorage.setItem("store_ZipCode", data.nearestStore.zip_Code);
                }

                if (data.customerID) {
                    localStorage.setItem('customerID', data.customerID);
                }

                Swal.fire({
                    title: 'Login Successful!',
                    text: `Welcome, ${data.firstName}!`,
                    icon: 'success',
                    confirmButtonText: 'Continue',
                }).then(() => {
                    navigate('/mPerks'); // Redirect to mPerks page after the user clicks "Continue"
                });
                
                // Navigate to the home page (or any page you want after successful login)
                navigate('/'); // Adjust the target route as necessary
            } else {
                setError(data.message || 'Invalid credentials. Please try again.');
            }
        } catch (err) {
            console.error('Error during login:', err);
            setError('An error occurred during login.');
        }
    };

    const handleToggle = () => {
        setShowPassword(!showPassword);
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
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button
                        type="button"
                        className="show-password-toggle"
                        onClick={handleToggle}
                    >
                        {showPassword ? 'Hide Password' : 'Show Password'}
                    </button>
                </div>
                {error && <p className="error">{error}</p>}
                <button type="submit">Login</button>
                <div className="register-link">
                    <p>New here? <Link to="/CreateAccount">Register now</Link></p>
                    <p>Forgot your Password? <Link to="/ForgotPassword">Reset Password</Link></p>
                </div>
            </form>
        </div>
    );
}

export default Login;
