import React, { useState } from 'react';
import './AddtoCartButton.css'

function AddToCartButton  ({id, userId})  {
    const [error, setError] = useState('');
    const AddProductToCart = async () =>
    {
<<<<<<< HEAD
<<<<<<< HEAD
        console.log("Adding items with id: ", id);
=======
        
>>>>>>> 3b901014 (added support for all brands page)
=======
        console.log("Adding items with id: ", id);
>>>>>>> 7b14c7f1 (integrated checkout functionality with userid)
        try {
            const response = await fetch('http://localhost:5293/cart/AddProduct/' + id + '/' + userId, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },

            });
            const data = await response.json();
            console.log('Adding product response: ', data);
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
