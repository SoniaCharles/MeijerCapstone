import React from 'react';
import Orders from './components/Orders'; 
import { Provider } from 'react-redux';
import store from './app/store';


function OrderHistory() {
    return (
      <div>
        <h1>Order History</h1>
        <div>
            <Provider store={store}>
                <Orders />
            </Provider>
                
        </div>
       
      </div>
    );
  }
  
  export default OrderHistory;