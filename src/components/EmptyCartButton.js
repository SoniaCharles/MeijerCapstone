import React, { useState, useEffect } from 'react';
import './EmptyCartButton.css'
function EmptyCartButton  ()  {
    const [error, setError] = useState('');
    const EmptyCart = async () =>
    {
        try {
            const response = await fetch('https://mperks-simplygive24-backend-atekbqh6gwdkgffj.eastus2-01.azurewebsites.net/cart/ClearCart', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            const data = await response.text();
            console.log('Cleart Cart! ', data);
            if (!response.ok) {
               setError(data.messsage); 
            }
        } catch (err) {
            console.error('Error clearing the cart', err);
            setError('An error occurred.');
        }
    };
    return (
        <button className="empty-cart-button" onClick={EmptyCart}>
        Empty Cart
        </button>
    
    );
};

export default EmptyCartButton;
