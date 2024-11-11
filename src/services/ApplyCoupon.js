let setDiscount = () => {};

export const discountSetter = (setter) =>
{
    setDiscount = setter;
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
                if (data.mPerks != 1 && data.discount > 0)
                {

                    localStorage.setItem("discount", data.discount);
                    localStorage.setItem("couponId", data.coupon);

                    
                    alert("Successfully Applied Coupon to your Cart!");
                    return data.discount;
                }
                if (data.discount  == -1)
                {
                    alert('Sorry! You have already used the coupon!');
                }
                else
                {
                    if (data.mPerks == 1)
                    {
                        localStorage.setItem("mPerksCoupon", data.mPerks);
                        alert("Successfully Added mPerk Points to your Cart!");
                    }
                    else
                    {
                        alert(`To apply this coupon please ensure to meet the criteria: ${couponCriteria}.`);
                    }
                }
                
            }
            else
            {
                alert("Unable to Apply Coupon!");
            }
        } catch (err) {
            console.error('Error!', err);
        }

}