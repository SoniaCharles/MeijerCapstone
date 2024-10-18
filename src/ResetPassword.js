import './ResetPassword.css';
import React from 'react';
import meijer_logo from './assets/meijer_logo.png'

function  ResetPassword () {
    return (
        <div className="forgot-password-container">
            <img src={meijer_logo} alt="meijer logo" /> 
            <h2>Reset Password</h2>
            <form> {/* <form> onSubmit={handleSubmit} */}
                <div className="forgot-password-input-group">
                    <label>New Password</label>
                    <input
                        type="text"
                        placeholder="New Password"
                        // value={email}
                        // onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>
    );
}

export default ResetPassword;
