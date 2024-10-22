import './ForgotPassword.css';
import React, { useState } from 'react';
import meijer_logo from './assets/meijer_logo.png';

function ForgotPassword() {
    const [email, setEmail] = useState('');  // State to capture email input
    const [message, setMessage] = useState('');  // State to store response message (success/failure)

    const handleSubmit = async (event) => {
        event.preventDefault();  // Prevent the default form submission behavior

        const forgotPasswordRequest = { email };

        try {
            const response = await fetch('https://mperks-simplygive24-backend-atekbqh6gwdkgffj.eastus2-01.azurewebsites.net/api/ForgotPassword', {  // Adjust the URL as needed
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(forgotPasswordRequest),
            });

            if (response.ok) {
                const data = await response.text();  // Get the success message
                setMessage(data);  // Display the success message
            } else {
                const error = await response.text();  // Get the error message
                setMessage(`Error: ${error}`);
            }
        } catch (error) {
            setMessage('Failed to send request. Please try again later.');
        }
    };

    return (
        <div className="forgot-password-container">
            <img src={meijer_logo} alt="meijer logo" />
            <h2>Forgot Password</h2>
            <form onSubmit={handleSubmit}>  {/* Handle form submit */}
                <div className="forgot-password-input-group">
                    <label>Email Address</label>
                    <input
                        type="email"  // Changed input type to email for validation
                        placeholder="Email Address"
                        value={email}  // Bind email state
                        onChange={(e) => setEmail(e.target.value)}  // Update email state on input change
                        required
                    />
                </div>
                <button type="submit">Submit</button>
            </form>
            {message && <p>{message}</p>}  {/* Display success or error message */}
        </div>
    );
}

export default ForgotPassword;
