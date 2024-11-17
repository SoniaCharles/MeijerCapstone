import Swal from 'sweetalert2';

let setDiscount = () => {};

export const discountSetter = (setter) =>
{
    setDiscount = setter;
}
export const CheckCoupon = async (userID, couponType, couponCriteria, level) =>
{
    try {
        const response = await fetch('http://localhost:5293/coupons/ApplyCoupon/' + userID , {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({couponType,couponCriteria, level }),
        });
        const data = await response.json();
        if (response.ok)
        {
            localStorage.setItem("discount", data.discount);
            localStorage.setItem("couponId", data.coupon);
            if (data.discount == 0)
            {
                localStorage.removeItem("couponId");
            }
            localStorage.setItem("FirstCouponCheck", data.firstCoupon);
            return data.discount;
        }

    }
    catch (err) {
        console.error('Error!', err);
    }

}
export const ApplyCoupon = async (userID, couponType, couponCriteria, level) =>
    {
        console.log("userid in apply coupons: ",userID );
        console.log("couponType in apply coupons: ",couponType );
        console.log("couponCriteria in apply coupons: ",couponCriteria );
        console.log("level in apply coupons: ",level );


        try {
            const response = await fetch('http://localhost:5293/coupons/ApplyCoupon/' + userID , {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({couponType,couponCriteria, level }),
            });
            const data = await response.json();
            console.log("the discount : ", data);
            if (response.ok)
            {
                localStorage.setItem("discount", data.discount);
                localStorage.setItem("couponId", data.coupon);
                localStorage.setItem("FirstCouponCheck", data.firstCoupon);
                if (data.mPerks != 1 && data.discount > 0)
                {                
                    Swal.fire({
                        title: 'Coupon Applied!',
                        text: 'Successfully applied the coupon to your cart!',
                        icon: 'success',
                        confirmButtonText: 'OK',
                    });
                    return data.discount;
                }
                if (data.discount  == -1)
                {
                    Swal.fire({
                        title: 'Coupon Already Used',
                        text: 'Sorry! You have already used this coupon.',
                        icon: 'warning',
                        confirmButtonText: 'Got it',
                    });
                }
                else
                {
                    if (data.mPerks == 1)
                    {
                        localStorage.setItem("mPerksCoupon", data.mPerks);
                        Swal.fire({
                            title: 'mPerks Points Added',
                            text: `Successfully added mPerks points to your cart.`,
                            icon: 'success',
                            confirmButtonText: 'OK',
                        });
                    }
                    else
                    {
                        Swal.fire({
                            title: 'Coupon Criteria Not Met',
                            text: `To apply this coupon, please ensure you meet the criteria: ${couponCriteria}.`,
                            icon: 'info',
                            confirmButtonText: 'Understood',
                        });
                    }
                   
                }
                
            }
            else
            {
                Swal.fire({
                    title: 'Error',
                    text: 'Unable to apply the coupon. Please try again later.',
                    icon: 'error',
                    confirmButtonText: 'OK',
                });
            }
        } catch (err) {
            console.error('Error!', err);
        }

}