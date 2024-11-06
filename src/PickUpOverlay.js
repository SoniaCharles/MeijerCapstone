import './PickUpOverlay.css';
import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import pin from './assets/pickup_location_pin.png';
import { useClickAway } from 'react-use';

function PickUpOverlay({ onClose }) {
    const navigate = useNavigate();
    const overlayRef = useRef(null);

    useClickAway(overlayRef, () => {
        onClose();
    });

    const [nearestStore, setNearestStore] = useState(null);

    useEffect(() => {
        const updateNearestStore = () => {
            
            const storeData = {
                streetName: localStorage.getItem('store_StreetName'),
                city: localStorage.getItem('store_City'),
                state: localStorage.getItem('store_State'),
                zipcode: localStorage.getItem('store_ZipCode')
            };
            // console.log("city", city);
            // Check if store data exists and set it to state
            if (storeData.streetName && storeData.city && storeData.state && storeData.zipcode) {
                setNearestStore(storeData);
            } else {
                setNearestStore(null); // Reset if no store data is found
            }
        };
    
        updateNearestStore(); // Initial fetch
    
        // Add event listener for storage changes (for demonstration purposes)
        window.addEventListener('storage', updateNearestStore);
        
        // Disable scrolling when the overlay is open
        document.body.classList.add('no-scroll');
        return () => {
            document.body.classList.remove('no-scroll');
            window.removeEventListener('storage', updateNearestStore); // Clean up the listener
        };
    }, []);
    

    const handleNavigation = (path) => {
        navigate(path);
        onClose(); // Trigger overlay close when navigating
    };

    return (
        <div className="pick-up-overlay">
            <div className="pick-up-overlay-content" ref={overlayRef}>
                <button className="pick-up-overlay-close" onClick={onClose}>x</button>
                <div className="pick-up-overlay-body">
                    <img src={pin} alt="location" />
                    <h3>Your pick-up location:</h3>
                    {nearestStore ? (
                        <p>{nearestStore.streetName}, {nearestStore.city}, {nearestStore.state} {nearestStore.zipcode}</p>
                    ) : (
                        <p>No store information available.</p>
                    )}
                </div>
            </div>
        </div>
    );
}

export default PickUpOverlay;
