import React, { useState, useEffect } from 'react';
import './Quantity.css'

function Quantity  () 
{
    const [quantity, setQuantity] = useState('');
    const [cartQuantityVisible, setCartQuantityVisible] = useState('false');
    const [error, setError] = useState('');

    
    const ProductQuantity = async () =>
        {
            const user = localStorage.getItem('customerID');
            if (user)
            {
                try {
                    const response = await fetch('http://localhost:5293/cart/ProductsQuantity/' + user , {
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                    });
                    
                    const data = await response.json();
                    if (response.ok) 
                    {
                        setQuantity(data);
                        if (data > 0)
                        {
                            setCartQuantityVisible(!cartQuantityVisible);
                        }
                        else
                        {
                            setCartQuantityVisible(cartQuantityVisible);
                        }
                        
                    } else {
                        setError(data.message); 
                    }
                } catch (err) {
                    console.error('Error getting products quantity', err);
                    setError('An error occurred.');
                }

            }
            
        };
        useEffect(() => {
            ProductQuantity();
            const interval = setInterval(ProductQuantity, 1000);
            return() => clearInterval(interval);
        }, []);
    
    
    if (cartQuantityVisible)
    {
        return null;
    }
    return(
        <div className="circle-quantity" > {quantity} </div>
        )
        
    
        

}

export default Quantity;
