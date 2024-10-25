import React, { useState } from 'react';
import './AddtoCartButton.css'

function AddToCartButton  ({id, userId})  {
    const [error, setError] = useState('');
    const AddProductToCart = async () =>
    {
        
        try {
            const response = await fetch('http://localhost:5293/cart/AddProduct/' + id + '/' + userId, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ id, userId }), 

            });
            const data = await response.json();
            console.log('Adding product response: ', response);
            if (!response.ok) 
            {
               setError(data.messsage); 
            }
        } catch (err) {
            console.error('Error Adding product to Cart:', err);
            setError('An error occurred.');
        }
    }

   

    return (
        <button className="circle-button" onClick={AddProductToCart}>
        +
        </button>
    
    );
};

export default AddToCartButton;
