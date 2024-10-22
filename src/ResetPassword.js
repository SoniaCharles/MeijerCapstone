import './ResetPassword.css';
import React, { useState } from 'react';
import meijer_logo from './assets/meijer_logo.png';

function ResetPassword() {
    const [email, setEmail] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();

        const resetPasswordRequest = { email, newPassword };

        try {
            const response = await fetch('http://localhost:5293/api/ResetPassword', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(resetPasswordRequest),
            });

            if (response.ok) {
                setMessage('Password has been successfully reset.');
            } else {
                const errorMessage = await response.text();
                setMessage(`Error: ${errorMessage}`);
            }
        } catch (error) {
            setMessage('Failed to reset password. Please try again later.');
        }
    };

    return (
        <div className="forgot-password-container">
            <img src={meijer_logo} alt="meijer logo" />
            <h2>Reset Password</h2>
            <form onSubmit={handleSubmit}>
                <div className="forgot-password-input-group">
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="forgot-password-input-group">
                    <label>New Password</label>
                    <input
                        type="password"
                        placeholder="New Password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Submit</button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
}

export default ResetPassword;
