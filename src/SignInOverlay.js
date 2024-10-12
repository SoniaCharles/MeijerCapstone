import './SignInOverlay.css';
import { Link } from 'react-router-dom';
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
import mperks from './assets/mperks.png'

function SignInOverlay( { onClose }) {
    const navigate = useNavigate();

    useEffect(() => {
        document.body.classList.add('no-scroll');
        return () => {
            document.body.classList.remove('no-scroll');
        };
    }, []); 

    // Close overlay when navigating to a new page
    const handleNavigation = (path) => {
        navigate(path);
        onClose(); // Trigger overlay close when navigation happens
    };

    return (
        <div className="overlay">
            <div className="overlay-content">
                <button className="cart-overlay-close" onClick={onClose}>x</button>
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
                            <button
                                className="btn create-account"
                                onClick={() => handleNavigation('/CreateAccount')}
                            >
                                Create Account
                            </button>
                        </div>
                        <div className="login-section">
                            <p>Already have an account?</p>
                            <button
                                className="btn login"
                                onClick={() => handleNavigation('/Login')}
                            >
                                Login
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SignInOverlay;
