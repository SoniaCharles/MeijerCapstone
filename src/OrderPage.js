import React from 'react';
import { useLocation } from 'react-router-dom';
import Orders from './components/Orders'; 
import { Provider } from 'react-redux';
import store from './app/store';

function OrderPage() {
    const location = useLocation();
    const data = location.state;
    return (
      <div>
        <h1>Order </h1>
       
        <div>
            
                
        </div>
       
      </div>
    );
}
  
export default OrderPage;