import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from "react-redux";
import './CheckoutButton.css'
import { GetCartItems } from '../services/cart';
import { CreateTransaction, GetNumberOfTransactions } from '../services/transactions';


export default () => {
        const dispatch = useDispatch();
        const cart = useSelector(state => state.cartReducer.cart);
        const transactions = useSelector(state => state.transactionsReducer.transactions);
        const number_of_transactions =(state => state.transactionsReducer.number_of_transactions); 
        const [loading, setLoading] = useState(true);
    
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
        }, [dispatch]); 

      

        const Checkout = async () =>
        {
            const product_list = [];
            const brand_list = [];
            let number_of_items = 0;
            let total = 0;
            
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

                console.log('product list:', product_list, 'brand_list:', brand_list.join(', '), 'total:', total )
                
            });

            var currentdate = new Date(); 
            var datetime = "Last Sync: " + currentdate.getDate() + "/"
                + (currentdate.getMonth()+1)  + "/" 
                + currentdate.getFullYear() + " @ "  
                + currentdate.getHours() + ":"  
                + currentdate.getMinutes() + ":" 
                + currentdate.getSeconds();

            

            console.log("right before payload:", brand_list.join(', ') );
            
            const transactionPayload = {
                transaction: {
                    id: number_of_transactions + 1,
                    products_Purchased: product_list.join(', '),
                    brands_Purchased: brand_list.join(', '),
                    date_Time: "12:00",
                    customer_ID: 2,
                    coupons_Used: "None", 
                    discount: 0.99, 
                    amount_Donated: 0.99, 
                    total: total
                }

            }
            
            await CreateTransaction(dispatch,  transactionPayload);

        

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

