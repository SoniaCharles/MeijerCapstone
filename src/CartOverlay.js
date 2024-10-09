import './CartOverlay.css';
import { Link } from 'react-router-dom';
import React from 'react';

function CartOverlay({ cartItems, totalPrice, onClose }) {
    return (
        <div className="cart-overlay">
            <div className="cart-overlay-content">
                <button className="cart-overlay-close" onClick={onClose}>X</button>
                <h2>Your Cart</h2>
                {cartItems.length > 0 ? (
                    <div>
                        <ul className="cart-items">
                            {cartItems.map((item, index) => (
                                <li key={index} className="cart-item">
                                    <img src={item.image} alt={item.name} className="cart-item-image" />
                                    <div className="cart-item-info">
                                        <h3>{item.name}</h3>
                                        <p>Quantity: {item.quantity}</p>
                                        <p>Price: ${item.price}</p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                        <div className="cart-total">
                            <p>Total: ${totalPrice.toFixed(2)}</p>
                        </div>
                        <div className="cart-actions">
                            <Link to="/checkout" className="checkout-btn">Proceed to Checkout</Link>
                            <Link to="/products" className="continue-shopping-btn">Continue Shopping</Link>
                        </div>
                    </div>
                ) : (
                    <p>Your cart is empty!</p>
                )}
                {/* <button className="cart-overlay-close" onClick={onClose}>CLOSE</button>  */}
            </div>
        </div>
    );
}

export default CartOverlay;
