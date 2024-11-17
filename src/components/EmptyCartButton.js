import React, { useState, useEffect } from 'react';
import './EmptyCartButton.css'

import {fetchcartItems} from '../services/CartItem'


function EmptyCartButton  ()  {
    const [error, setError] = useState('');
    const EmptyCart = async () =>
    {
        const user = localStorage.getItem('customerID');
        if (user)
        {
            try {
                const response = await fetch('http://localhost:5293/cart/ClearCart/' + user, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const data = await response.text();
                console.log('Cleart Cart! ', data);
                if (!response.ok) {
                   setError(data.messsage); 
                }
                else
                {
                    fetchcartItems([]);
                    localStorage.removeItem("couponId");
                    localStorage.removeItem("discount");
                    localStorage.removeItem("mPerksCoupon");
                    localStorage.removeItem("FirstCouponCheck");


                }
            } catch (err) {
                console.error('Error clearing the cart', err);
                setError('An error occurred.');
            }
        }
        
    };
    return (
        <button className="empty-cart-button" onClick={EmptyCart}>
        Empty Cart
        </button>
    
    );
};

export default EmptyCartButton;
