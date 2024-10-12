import './CartOverlay.css';
import React, { useEffect } from 'react';
import meijer_logo from './assets/meijer_logo.png'

function CartOverlay({ onClose }) {
    useEffect(() => {
        document.body.classList.add('no-scroll');
        return () => {
            document.body.classList.remove('no-scroll');
        };
    }, []); 

    return (
        <div className="cart-overlay">
            <div className="cart-overlay-content">
                <div className="cart-title">Cart</div>
                <button className="cart-overlay-close" onClick={onClose}>x</button>
                <div className="cart-empty-message">
                    <img src={meijer_logo} alt="meijer logo" />
                    <p>Your cart is currently empty.</p>
                    <p>Search or browse items to start shopping!</p>
                </div>
            </div>
        </div>
    );
}

export default CartOverlay;
