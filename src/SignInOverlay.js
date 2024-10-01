import './SignInOverlay.css';
import { Link } from 'react-router-dom';
import React from 'react'
import mperks from './assets/mperks.png'

function SignInOverlay() {
    return (
        <div className="overlay">
            <div className="overlay-content">
                <div className="overlay-header">
                    <img src={mperks} alt="mperks" />
                </div>
                <div className="overlay-body">
                    <h3>mPerks is introducing a new rewards program.</h3>
                    <p>
                        mPerks users can now keep a shopping streak or earn badges 
                        for specific milestones and increase their mPerks point total.
                        Different levels of points receive different promotions and rewards.
                        Purchases of meijer branded products will results in donations to local 
                        nonprofits through Meijer's Simply Give donation program.
                    </p>
                    <div className="account-options">
                        <div className="create-account-section">
                            <Link to="/CreateAccount" className="btn create-account">
                                Create Account
                            </Link>
                        </div>
                        <div className="login-section">
                            <p>Already have an account?</p>
                            <Link to="/Login" className="btn login">
                                Login
                            </Link>
                        </div>
                        <br></br>
                        <div className="back-to-home">
                            <Link to="/" className="home">
                                Back to home. 
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SignInOverlay;
