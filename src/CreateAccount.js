import './CreateAccount.css';
import { Link } from 'react-router-dom';
import React from 'react';

function CreateAccount() {
    return (
        <div className="login-container">
            <h2>Create Account</h2>
            <form>
                <div className="input-group">
                    <label>First Name</label>
                    <input
                        type="text"
                        placeholder="First Name"
                        required
                    />
                </div>
                <div className="input-group">
                    <label>Last Name</label>
                    <input
                        type="text"
                        placeholder="Last Name"
                        required
                    />
                </div>
                <div className="input-group">
                    <label>Email</label>
                    <input
                        type="text"
                        placeholder="Enter your email"
                        required
                    />
                </div>
                <div className="input-group">
                    <label>Phone Number</label>
                    <input
                        type="text"
                        placeholder="Enter your phone number"
                        required
                    />
                </div>
                <div className="input-group">
                    <label>Set a password</label>
                    <input
                        type="password"
                        placeholder="Enter your password"
                        required
                    />
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}
  
export default CreateAccount;