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
            const data = await response.text();
            if (response.ok)
            {
                if (data > 0)
                {
                    localStorage.setItem("discount", data);
                    alert("Successfully Applied Coupon to your Cart!");
                    return data;
                }
                else
                {
                    alert(`To apply this coupon please ensure to meet the criteria: ${couponCriteria}.`);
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