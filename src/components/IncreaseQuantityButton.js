import React, { useState, useEffect } from 'react';
import {fetchcartItems} from '../services/CartItem'

function IncreaseQuantityButton  ({product, userID})  {
    const [error, setError] = useState('');
    const IncreaseQuanity = async () =>
    {
        console.log("the product: ", product);
        if (userID)
        {
            try {
                const response = await fetch('http://localhost:5293/cart/IncreaseQuantity/' + product.productIndex + '/' + userID, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const data = await response.json();
                console.log('Increase Quantity for: ', data);
                if (!response.ok) {
                   setError(data.messsage); 
                }
                else
                {
                    fetchcartItems(data);
                }
            } catch (err) {
                console.error('Error Increasing the product quantity', err);
                setError('An error occurred.');
            }
        }
       
    };
   

   

    return (
        <button className="Increase" onClick={IncreaseQuanity}>
        +
        </button>
    
    );
};

export default IncreaseQuantityButton;
