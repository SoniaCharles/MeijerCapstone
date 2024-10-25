import React, { useState } from 'react';
import './AddtoCartButton.css'

function AddToCartButton  ({item, UserId})  {
    const [error, setError] = useState('');
    const AddProductToCart = async () =>
    {
        console.log("item: ", item);

        try {
            const response = await fetch('http://localhost:5293/cart/AddProduct/' + item + '/' + UserId, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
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
