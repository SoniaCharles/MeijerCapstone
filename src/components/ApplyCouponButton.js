import React, { useState } from 'react';
import './ApplyCouponButton.css'
import {ApplyCoupon, discountSetter} from '../services/ApplyCoupon'
import { useEffect } from 'react'

function ApplyCouponButton ({userID, couponType, couponCriteria, level, setDiscount}) 
{
    const fetchDiscount = async () =>
    {
        const coupon = await ApplyCoupon(userID, couponType, couponCriteria, level);
        console.log("here is the coupon : ", coupon);
        setDiscount(coupon);
        

    }
    
    

    return (
        <button className = "apply-button" onClick={fetchDiscount}>
        Apply 
        </button>
    );

}

export default ApplyCouponButton;