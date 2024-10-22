import './CreateAccount.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for redirection
import React from 'react';
import meijer_logo from './assets/meijer_logo.png'

function CreateAccount() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [password, setPassword] = useState('');
    const [birthdate, setBirthdate] = useState(''); // Add state for birthdate

    const navigate = useNavigate();  // Initialize navigate for redirection

    const handleSubmit = async (event) => {
        event.preventDefault(); // Prevent the default form submission

        const userData = {
            firstName,
            lastName,
            email,
            phone1: phoneNumber, // Update to match backend property
            password,
            birthdate, // Add birthdate to the request
        };

        try {
            const response = await fetch('https://mperks-simplygive24-backend-atekbqh6gwdkgffj.eastus2-01.azurewebsites.net/api/CreateAccount', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData),
            });

            const data = await response.json();
            if (response.ok) { // Check if response is OK (status code 200-299)
                alert('Account created successfully!');
                navigate('/mPerks');  // Redirect to mPerks page on successful account creation
            } else {
                alert('Error creating account: ' + data.message);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error creating account');
        }
    };

    return (
        <div className="create-account-container">
            <img src={meijer_logo} alt="meijer logo" /> 
            <h2>Create Account</h2>
            <form onSubmit={handleSubmit}>
                <div className="create-account-input-group">
                    <label>First Name</label>
                    <input
                        type="text"
                        placeholder="First Name"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                    />
                </div>
                <div className="create-account-input-group">
                    <label>Last Name</label>
                    <input
                        type="text"
                        placeholder="Last Name"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                    />
                </div>
                <div className="create-account-input-group">
                    <label>Date of Birth</label>
                    <input
                        type="date" // Use type="date" for better date input
                        value={birthdate}
                        onChange={(e) => setBirthdate(e.target.value)}
                        required
                    />
                </div>
                <div className="create-account-input-group">
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="create-account-input-group">
                    <label>Phone Number</label>
                    <input
                        type="text"
                        placeholder="Enter your phone number"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        required
                    />
                </div>
                <div className="create-account-input-group">
                    <label>Set a password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default CreateAccount;
