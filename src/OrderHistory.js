import React from 'react';
import Orders from './components/Orders'; 
import { Provider } from 'react-redux';
import store from './app/store';
import './OrderHistory.css'


function OrderHistory() {
    return (
      <div className='main-div'>
        <h1>Order History</h1>
        <div className='transaction-list'>
            {/* <Provider store={store}> */}
            <Orders />
            
                
        </div>
       
      </div>
    );
}
  
export default OrderHistory;