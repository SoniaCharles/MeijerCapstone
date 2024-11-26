export const AddCouponToUser = async (userId) =>
{
    const coupon = localStorage.getItem("couponId");
    console.log("coupon in add coupon to user: ", coupon, typeof coupon );
    if (coupon)
    {
        try{
            const response = await fetch('http://localhost:5293/coupons/AddCoupon/' + userId + '/' + coupon , {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const data = await response.text();
        }
        catch(err) {
            console.error('Error!', err);
        }    
    }
    
   

}