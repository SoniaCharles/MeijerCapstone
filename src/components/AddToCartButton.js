import React, { useState } from 'react';
import './AddtoCartButton.css'

import {fetchcartItems} from '../services/CartItem'

function AddToCartButton  ({id, userId})  {
    const [error, setError] = useState('');
    const AddProductToCart = async () =>
    {

        console.log("Adding items with id: ", id);
        if (userId)
        {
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
                else
                {
                    fetchcartItems(data);
                }
            } catch (err) {
                console.error('Error Adding product to Cart:', err);
                setError('An error occurred.');
            }
        }
        
    }

   

    return (
        <button className="circle-button" onClick={AddProductToCart}>
        +
        </button>
    
    );
};

export default AddToCartButton;
