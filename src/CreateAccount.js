import './CreateAccount.css';
<<<<<<< HEAD
import { useState } from 'react';
import React from 'react';

function CreateAccount() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [password, setPassword] = useState('');

    const handleSubmit = async (event) => {
        event.preventDefault(); // Prevent the default form submission

        const userData = {
            firstName,
            lastName,
            email,
            phoneNumber,
            password,
        };

        try {
            const response = await fetch('/create-account', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData),
            });

            const data = await response.json();
            if (data.success) {
                alert('Account created successfully!');
            } else {
                alert('Error creating account: ' + data.message);
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Error creating account');
        }
    };

    return (
        <div className="login-container">
            <h2>Create Account</h2>
            <form onSubmit={handleSubmit}>
=======
import { Link } from 'react-router-dom';
import React from 'react';

function CreateAccount() {
    return (
        <div className="login-container">
            <h2>Create Account</h2>
            <form>
>>>>>>> origin/main
                <div className="input-group">
                    <label>First Name</label>
                    <input
                        type="text"
                        placeholder="First Name"
<<<<<<< HEAD
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
=======
>>>>>>> origin/main
                        required
                    />
                </div>
                <div className="input-group">
                    <label>Last Name</label>
                    <input
                        type="text"
                        placeholder="Last Name"
<<<<<<< HEAD
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
=======
>>>>>>> origin/main
                        required
                    />
                </div>
                <div className="input-group">
                    <label>Email</label>
                    <input
<<<<<<< HEAD
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
=======
                        type="text"
                        placeholder="Enter your email"
>>>>>>> origin/main
                        required
                    />
                </div>
                <div className="input-group">
                    <label>Phone Number</label>
                    <input
                        type="text"
                        placeholder="Enter your phone number"
<<<<<<< HEAD
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
=======
>>>>>>> origin/main
                        required
                    />
                </div>
                <div className="input-group">
                    <label>Set a password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
<<<<<<< HEAD
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
=======
>>>>>>> origin/main
                        required
                    />
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}
<<<<<<< HEAD

export default CreateAccount;
=======
  
export default CreateAccount;
>>>>>>> origin/main
