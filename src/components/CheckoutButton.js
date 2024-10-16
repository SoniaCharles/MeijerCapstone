import React, { useState, useEffect } from 'react';
import './CheckoutButton.css'
function CheckoutButton  ()  {
    const [error, setError] = useState('');
    const Checkout = async () =>
    {
        try {
            const response = await fetch('http://localhost:5293/cart/ClearCart', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            const data = await response.text();
            console.log('Checkout Complete! ', data);
            if (!response.ok) {
               setError(data.messsage); 
            }
        } catch (err) {
            console.error('Error checking out', err);
            setError('An error occurred.');
        }
    };
   

   

    return (
        <button className="checkout-button" onClick={Checkout}>
        Checkout
        </button>
    
    );
};

export default CheckoutButton;