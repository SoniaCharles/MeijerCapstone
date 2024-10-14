import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function EmptyCartLink  ()  {
    const [error, setError] = useState('');
    const EmptyCart = async () =>
    {
        try {
            const response = await fetch('http://localhost:5293/cart/ClearCart', {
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
        <Link className="EmptyCart" onClick={EmptyCart}>
        Empty Cart
        </Link>
    
    );
};

export default EmptyCartLink;
