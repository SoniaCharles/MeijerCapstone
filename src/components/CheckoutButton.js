import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import './CheckoutButton.css'
import { ClearCart, GetCartItems } from '../services/cart';
import { NewTransaction, GetNumberOfTransactions } from '../services/transactions';
import { useNavigate } from 'react-router-dom';


export default () => {
        const dispatch = useDispatch();
        const cart = useSelector(state => state.cartReducer.cart);
        const transactions = useSelector(state => state.transactionsReducer.transactions);
        const number_of_transactions = useSelector(state => state.transactionsReducer.number_of_transactions); 
        const [loading, setLoading] = useState(true);
        const navigate = useNavigate();
    
        // useEffect(() => {
        //     const fetchData = async () => {
        //         await GetCartItems(dispatch);
                
        //     };
    
        //     fetchData();     
            
        // }, []);
        useEffect(() => {
            const fetchData = async () => {
                await GetCartItems(dispatch);
                await GetNumberOfTransactions(dispatch); 
            };
        
            fetchData();
        }, []);
        
    

      

        const Checkout = async () =>
        {
            const product_list = [];
            const brand_list = [];
            let number_of_items = 0;
            let total = 0;
            let discount = 0.99;
            
            cart.map(e => {
                let i = 0;
                while (i < e.productQuantity)
                {
                    product_list[number_of_items] = e.productName;
                    brand_list[number_of_items] = e.brand;
                    number_of_items++;
                    total += e.retailPrice;  
                    i++;
                }

                console.log('product list:', product_list, 'brand_list:', brand_list.join(', '), 'total:', total );
                
            });
            
            var currentdate = new Date();
            var monthNames = ["January", "February", "March", "April", "May", "June", 
                  "July", "August", "September", "October", "November", "December"];
            var hours = currentdate.getHours();
            var ampm = hours >= 12 ? "PM" : "AM";  // Determine AM or PM
            hours = hours % 12;  // Convert to 12-hour format
            hours = hours ? hours : 12;      
            var datetime = monthNames[currentdate.getMonth()+1] + " "
                + currentdate.getDate()  + ", " 
                + currentdate.getFullYear() + " @ "  
                + hours + ":"  
                + currentdate.getMinutes() + ":" 
                + currentdate.getSeconds() + " "
                + ampm;

            

            console.log("right before payload:", brand_list.join(', ') );

            let k = 0;
            let transaction;

            for (transaction in number_of_transactions) {
                k++;
            }

            const transactions_in_db = k;

            console.log("number of transactions:",transactions_in_db);
            const user = localStorage.getItem('customerID');
            const final_total = (total - discount).toFixed(2);

            
            const transactionPayload = {  
                "TransactionID": transactions_in_db + 1,
                "CustomerID": user,
                "Brands_Purchased": brand_list.join(', '),
                "Date_Time": datetime,   
                "Coupons": "1/2 off", 
                "Discount": discount,
                "mPerks_points": 123, 
                "Donation": 0.99, 
                "Total": final_total,
                "Products_Purchased": product_list.join(', '),
                "Product_Prices": "0.99, 1.29",
                
            }
            console.log("right before transaction:", transactionPayload );
            
            NewTransaction(dispatch,  transactionPayload);

            ClearCart(dispatch);

            navigate('../OrderConfirmation', { replace: true });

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

