import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Import useLocation to access the state

function RemoveProduct  ({productID})  {
    const [error, setError] = useState('');
    const Remove = async () =>
    {
        try {
            const response = await fetch('http://localhost:5293/cart/RemoveProduct/' + productID, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            const data = await response.text();
            if (!response.ok) 
            {
               setError(data.messsage); 
            }
        } catch (err) {
            console.error('Error sending mPerk points data', err);
            setError('An error occurred.');
        }

    }
   

    return (
        <Link className="remove-link" onClick={Remove}>
        Remove
        </Link>
    
    );
};

export default RemoveProduct;
