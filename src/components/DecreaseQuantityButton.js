import React, { useState, useEffect } from 'react';
import {fetchcartItems} from '../services/CartItem'
import {CheckCoupon} from '../services/ApplyCoupon'

const getCoupon = async() =>
{
    const coupon_id = localStorage.getItem('couponId');
    console.log("the id of the coupon applied : ", coupon_id);
    try {
        const response = await fetch('http://localhost:5293/coupons/GetCoupon/' + coupon_id, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        const data = await response.json();
        console.log("data ", data);
        if (response.ok) 
        {
            return data;
        }
    } catch (err) {
        console.error('Error getting coupon info', err);
    }

}
function DecreaseQuantityButton  ({product, userID, setDiscount})  {
    const [error, setError] = useState('');
    const DecreaseQuanity = async () =>
    {
        if (userID)
        {
            try {
                const response = await fetch('http://localhost:5293/cart/ReduceQuantity/' + product.productIndex + '/' + userID, {
                    method: 'DELETE',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const data = await response.json();
                if (!response.ok) {
                   setError(data.messsage); 
                }
                else
                {
                    fetchcartItems(data);
                    var coupon = await getCoupon();
                    const Applied_coupon = await CheckCoupon(userID, coupon.couponType, coupon.couponCriteria, coupon.mPerksLevel);
                    setDiscount(Applied_coupon);
                }
            } catch (err) {
                console.error('Error reducing the product quantity', err);
                setError('An error occurred.');
            }
        }
        
    };
   

   

    return (
        <button className="Decrease" onClick={DecreaseQuanity}>
        -
        </button>
    
    );
};

export default DecreaseQuantityButton;
