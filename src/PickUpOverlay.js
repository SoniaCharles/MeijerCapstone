import './PickUpOverlay.css';
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';





function PickUpOverlay({ onClose }) { // Accept nearestStore as a prop
    const navigate = useNavigate();
    const [customer, setCustomer] = useState(null);

   const [zipcode, setZipcode] = useState(0); 
    useEffect(() => {
        // Disable scrolling when the overlay is open
        document.body.classList.add('no-scroll');
        return () => {
            // Re-enable scrolling when the overlay is closed
            document.body.classList.remove('no-scroll');
        };
    }, []); 

        // Close overlay when navigating to a new page
        const handleNavigation = (path) => {
            navigate(path);
            onClose(); // Trigger overlay close when navigation happens
        };
    

    useEffect(() => 
    {
        const savedStore = localStorage.getItem('zipcode');
        console.log("store: ", savedStore);

        setZipcode(savedStore);
        // if (savedStore)
        // {
        //     console.log("store: ", savedStore.store_Address);
        //     setNearestStore(savedStore);
        // }

    })
    return (
        <div className="pick-up-overlay">
            <div className="pick-up-overlay-content">
                <button className="pick-up-overlay-close" onClick={onClose}>x</button>
                <div className="pick-up-overlay-body">
                    <h3>Your pick-up location:</h3>
                    {/* {nearestStore ? (  */}
                        {/* // Display nearest store information */}
                        {/* {nearestStore.Store_Address}, {nearestStore.CITY}, {nearestStore.STATE} */}
                        <p> {zipcode}</p>
                    {/* ) : (
                        <p>No store information available.</p>
                    )} */}
                </div>
            </div>
        </div>
    );
}

export default PickUpOverlay;
