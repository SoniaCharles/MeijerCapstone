import React, { useState } from 'react';
import './AddtoCartButton.css'

function AddToCartButton  ({item})  {
    const [error, setError] = useState('');
    const AddProductToCart = async () =>
    {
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
