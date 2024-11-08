import React from 'react';
import { Link } from 'react-router-dom';
import Orders from './components/Orders'; 
import { Provider } from 'react-redux';
import store from './app/store';
import './OrderHistory.css'


function OrderHistory() {
    return (
      <div className='main-div'>
        <div className="page-nav">
                <Link to="/">Meijer</Link>
                <span> | </span>
                <Link to="/mPerks">mPerks</Link>
                <span> | </span>
                <span>Order History</span>
            </div>
        <h1 className="order-history-title">Order History</h1>
        <div className='transaction-list'>
            {/* <Provider store={store}> */}
            <Orders />
            
                
        </div>
       
      </div>
    );
}
  
export default OrderHistory;