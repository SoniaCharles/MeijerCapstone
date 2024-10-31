import React, { useState } from 'react';
import './ApplyCouponButton.css'
import {ApplyCoupon} from '../services/ApplyCoupon'
import { useEffect } from 'react'

function ApplyCouponButton ({userID, couponType, couponCriteria, level}) 
{
    const fetchDiscount = async () =>
    {
        const coupon = await ApplyCoupon(userID, couponType, couponCriteria, level);
    }
    
    

    return (
        <button className = "apply-button" onClick={fetchDiscount}>
        Apply 
        </button>
    );

}

export default ApplyCouponButton;