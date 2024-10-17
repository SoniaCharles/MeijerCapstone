import './CartPage.css';
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom'; // Import useLocation to access the state
import meijer_logo from './assets/meijer_logo.png';
import CheckoutButton from './components/CheckoutButton';
import store from './app/store';
import { Provider } from 'react-redux';

function CartPage() {
    const location = useLocation(); // Access the location object
    const cartItems = location.state?.cartItems || []; // Get cartItems from state

    const navigate = useNavigate();

    const handleNavigate = () => {
        navigate('/OrderConfirmation'); // Navigates to the /about page
    };
    

    return (
        <div className="cart-page">
            <div className="cart-page-content">
                <div className="cart-page-title">Your Cart</div>
                {cartItems.length > 0 ? (
                    <div className="cart-page-items">
                        {cartItems.map((item, index) => (
                            <div key={index} className="cart-page-item">
                                <img src={item.image_URL} alt={item.productName} className="cart-page-item-image" />
                                <div className="cart-page-item-info">
                                    <h3 className="cart-page-item-name">
                                        {item.productName.split(' ')
                                            .map(word => word[0].toUpperCase() + word.slice(1).toLowerCase())
                                            .join(' ')}
                                    </h3>
                                    <p className="cart-page-item-price">
                                        Price: ${item.productQuantity * item.retailPrice}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div>
                        <img src={meijer_logo} alt="meijer logo" />
                        <p>Your cart is currently empty.</p>
                        <p>Search or browse items to start shopping!</p>
                    </div>
                )}
                <div className="checkout">
                    <Provider store={store}>
                        <CheckoutButton /> 
                    </Provider>
                         
                        
                </div>
            </div>
        </div>
    );
}

export default CartPage;

