import React, { useState } from 'react';
import './AddToCartButton.css'

import {fetchcartItems} from '../services/CartItem'

function AddToCartButton  ({id, userId})  {
    const [error, setError] = useState('');
    const AddProductToCart = async () =>
    {
<<<<<<< HEAD
        try {
            const response = await fetch('https://mperks-simplygive24-backend-atekbqh6gwdkgffj.eastus2-01.azurewebsites.net/cart/AddProduct/' + item, {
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
=======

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
>>>>>>> main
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
