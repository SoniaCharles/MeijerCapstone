import React, { useState, useEffect } from 'react';

function DecreaseQuantityButton  ({product})  {
    const [error, setError] = useState('');
    const DecreaseQuanity = async () =>
    {
        console.log("the product: ", product);
        try {
            const response = await fetch('https://mperks-simplygive24-backend-atekbqh6gwdkgffj.eastus2-01.azurewebsites.net/cart/ReduceQuantity/' + product.productIndex, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            const data = await response.json();
            console.log('Recudce Quantity for: ', data);
            if (!response.ok) {
               setError(data.messsage); 
            }
        } catch (err) {
            console.error('Error reducing the product quantity', err);
            setError('An error occurred.');
        }
    };
   

   

    return (
        <button className="Decrease" onClick={DecreaseQuanity}>
        -
        </button>
    
    );
};

export default DecreaseQuantityButton;
