import './ResetPassword.css';
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import meijer_logo from './assets/meijer_logo.png';

function ResetPassword() {
    const [email, setEmail] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [passwordsMatch, setPasswordsMatch] = useState(true);
    const [validationErrors, setValidationErrors] = useState([]);
    const [message, setMessage] = useState('');
    const [token, setToken] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const urlParams = new URLSearchParams(window.location.search);
        const token = urlParams.get('token');
        setToken(token);
    }, []);

    const validatePassword = (password) => {
        const errors = [];
        if (password.length < 8) {
            errors.push('Password must be at least 8 characters long.');
        }
        if (!/[A-Z]/.test(password)) {
            errors.push('Password must contain at least one uppercase letter.');
        }
        if (!/[a-z]/.test(password)) {
            errors.push('Password must contain at least one lowercase letter.');
        }
        if (!/[0-9]/.test(password)) {
            errors.push('Password must contain at least one number.');
        }
        if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
            errors.push('Password must contain at least one special character.');
        }
        return errors;
    };

    const handleNewPasswordChange = (value) => {
        setNewPassword(value);
        setPasswordsMatch(value === confirmPassword);
        setValidationErrors(validatePassword(value));
    };

    const handleConfirmPasswordChange = (value) => {
        setConfirmPassword(value);
        setPasswordsMatch(value === newPassword);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!passwordsMatch) {
            setMessage('Passwords do not match.');
            return;
        }

        if (validationErrors.length > 0) {
            setMessage('Please fix the password requirements.');
            return;
        }

        const resetPasswordRequest = { email, newPassword, token };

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
                setTimeout(() => {
                    navigate('/login');
                }, 2000); // Redirect to login after 2 seconds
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
                        onChange={(e) => handleNewPasswordChange(e.target.value)}
                        required
                    />
                </div>
                <div className="forgot-password-input-group">
                    <label>Re-enter Password</label>
                    <input
                        type="password"
                        placeholder="Re-enter Password"
                        value={confirmPassword}
                        onChange={(e) => handleConfirmPasswordChange(e.target.value)}
                        required
                    />
                </div>
                <div>
                    {passwordsMatch && newPassword && validationErrors.length === 0 && (
                        <p className="success-message">You've a new strong password!</p>
                    )}
                </div>
                <div>
                    {!passwordsMatch && <p className="error-message">Passwords do not match.</p>}
                    {validationErrors.length > 0 && (
                        <ul className="error-message">
                            {validationErrors.map((error, index) => (
                                <li key={index}>{error}</li>
                            ))}
                        </ul>
                    )}
                </div>
                <button type="submit" disabled={validationErrors.length > 0 || !passwordsMatch}>
                    Submit
                </button>
            </form>
            {message && <p>{message}</p>}
        </div>
    );
}

export default ResetPassword;
