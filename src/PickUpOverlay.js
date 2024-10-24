import './PickUpOverlay.css';
import { Link } from 'react-router-dom';
import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom';

function PickUpOverlay( { onClose }) {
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
        <div className="pick-up-overlay">
            <div className="pick-up-overlay-content">
                <button className="pick-up-overlay-close" onClick={onClose}>x</button>
                <div className="pick-up-overlay-body">
                    <h3>Your pick up location: </h3>
                </div>
            </div>
        </div>
    );
}

export default PickUpOverlay;
