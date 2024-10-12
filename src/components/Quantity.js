import React, { useState } from 'react';
import './Quantity.css'

function Quantity  () 
{
    const [quantity, setQuantity] = useState('');
    const [error, setError] = useState('');

    const ProductQuantity = async () =>
    {
        try {
            const response = await fetch('http://localhost:5293/cart/ProductsQuantity', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            const data = await response.json();
            if (response.ok) 
            {
                setQuantity(data);
                
            } else {
               setError(data.messsage); 
            }
        } catch (err) {
            console.error('Error getting products quantity', err);
            setError('An error occurred.');
        }


    }
    return(
    <div className="circle-quantity" > {quantity} </div>);
        

}

export default Quantity;
