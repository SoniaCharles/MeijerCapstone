import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import './CheckoutButton.css'
import { ClearCart, GetCartItems} from '../services/cart';
import { BadgeEarned } from '../services/BadgeEarned'
import { NewTransaction, GetNumberOfTransactions } from '../services/transactions';
import { useNavigate } from 'react-router-dom';
import { AddCouponToUser } from '../services/AddCoupon';

export default ({cartItems,userID,TotalPrice, DonationPrice , mPerkPoints, Badges, discount}) => {

        console.log("userid: ", userID);
        const dispatch = useDispatch();
        const cart = useSelector(state => state.cartReducer.cart);
        const transactions = useSelector(state => state.transactionsReducer.transactions);
        const number_of_transactions = useSelector(state => state.transactionsReducer.number_of_transactions); 
        const [loading, setLoading] = useState(true);
        const navigate = useNavigate();
        const [count, setCount] = useState(0);
    
        useEffect(() => {
            const fetchData = async () => {
                await GetCartItems(dispatch,userID );
                const transactions = await GetNumberOfTransactions(dispatch); 
                setCount(transactions);
            };
        
            fetchData();
        }, []);

        console.log('Badges: ', Badges);
      

        const Checkout = async () =>
        {

            const product_list = [];
            const brand_list = [];
            let number_of_items = 0;
            const price = [];
            
            cartItems.map(e => {
                let i = 0;
                while (i < e.productQuantity)
                {
                    product_list[number_of_items] = e.productName;
                    brand_list[number_of_items] = e.brand;
                    number_of_items++;
                    price[number_of_items] = e.retailPrice;  
                    i++;
                }

                console.log('product list:', product_list, 'brand_list:', brand_list.join(', '), 'total:', TotalPrice );
                
            });
            
            var currentdate = new Date();
            var monthNames = ["January", "February", "March", "April", "May", "June", 
                  "July", "August", "September", "October", "November", "December"];
            var hours = currentdate.getHours();
            var ampm = hours >= 12 ? "PM" : "AM";  // Determine AM or PM
            hours = hours % 12;  // Convert to 12-hour format
            hours = hours ? hours : 12;      
            var datetime = monthNames[currentdate.getMonth()] + " "
                + currentdate.getDate()  + ", " 
                + currentdate.getFullYear() + " @ "  
                + hours + ":"  
                + String(currentdate.getMinutes()).padStart(2, '0') + ":" 
                + String(currentdate.getSeconds()).padStart(2, '0') + " "
                + ampm;

            

            console.log("right before payload:", brand_list.join(', ') );

            console.log("number of transactions:",count);

            const prices = (price.map(x => x && x.toString())).join(',');
            console.log("prices :",prices);

            
            const transactionPayload = {  
                "transactionID": count + 2,
                "customerID": userID,
                "brands_Purchased": brand_list.join(', '),
                "date_Time": datetime,
                "coupons": "1/2 off", 
                "discount": discount, 
                "mPerks_points": mPerkPoints,
                "donation": DonationPrice, 
                "Total": TotalPrice,
                "products_Purchased": product_list.join(', '),
                "product_Prices": prices
            }
            console.log("right before transaction:", transactionPayload );
            
            NewTransaction(dispatch,  transactionPayload);

            AddCouponToUser(userID);


            localStorage.removeItem("discount");

            localStorage.removeItem("couponId");


            ClearCart(dispatch, userID);

            BadgeEarned(userID, Badges);

            navigate('../OrderConfirmation',
            {
                state: {cartItems, mPerkPoints, TotalPrice, DonationPrice, Badges, userID},
                replace: true,
            });

            console.log('Number of Items', number_of_items);
               
         };
        

        return (
                <button className="checkout-button" onClick={Checkout}  >
                Checkout
                </button>
        );
}    

// function CheckoutButton  ()  {
//     const [error, setError] = useState('');
//     // const dispatch = useDispatch();
//     // const cart = useSelector(state => state.cartReducer.cart);
//     const Checkout = async () =>
//     {
//         // cart.map(e => 
//         //     console.log(e.productIndex, e.brand, e.productName )
//         // )
   
//     };

    
   

//     return (
//         <button className="checkout-button" onClick={Checkout} >
//         Checkout
//         </button>
//     );
// }; 

// export default CheckoutButton;

// export default () => {
//     const dispatch = useDispatch();
//     const cart = useSelector(state => state.cartReducer.cart);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {
//         const fetchData = async () => {
//             await GetTransactions(dispatch);
//             setLoading(false);
//         };

//         fetchData();

        
        
//     }, []);
// }    

