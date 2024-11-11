import React, { useState } from 'react';
import './ApplyCouponButton.css'
import {ApplyCoupon, discountSetter} from '../services/ApplyCoupon'
import { useEffect } from 'react'

function ApplyCouponButton ({userID, couponType, couponCriteria, level, setDiscount, onDiscountApplied}) 
{
    const fetchDiscount = async () => {
        try {
            const coupon = await ApplyCoupon(userID, couponType, couponCriteria, level);
            console.log("here is the coupon:", coupon);
            setDiscount(coupon);

            // Notify the parent component that the discount has been applied
            if (onDiscountApplied) {
                onDiscountApplied();
            }
        } catch (error) {
            console.error("Error applying coupon:", error);
        }
    };
    

    return (
        <button className = "apply-button" onClick={fetchDiscount}>
        Apply 
        </button>
    );

}

export default ApplyCouponButton;