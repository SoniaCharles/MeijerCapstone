import './CartPage.css';
import React from 'react';
import { Link } from 'react-router-dom';
import meijer_logo from './assets/meijer_logo.png'

function CartPage() {
    return (
        <div className="cart-page">
            <div className="cart-page-content">
                <div className="cart-title">
                    Cart
                </div>
                <img src={meijer_logo} alt="meijer logo" />
                <p>Your cart is currently empty.</p>
                <p>Search or browse items to start shopping!</p>
            </div>
        </div>
    );
}

export default CartPage;
