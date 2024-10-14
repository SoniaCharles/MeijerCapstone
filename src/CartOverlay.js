import './CartOverlay.css';
import React, {  useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import meijer_logo from './assets/meijer_logo.png'
import DecreaseQuantityButton from './components/DecreaseQuantityButton';
import IncreaseQuantityButton from './components/IncreaseQuantityButton';
import EmptyCartButton from './components/EmptyCartButton';
import CartPage from './CartPage'

function CartOverlay({ cartItems, onClose }) {
    const navigate = useNavigate();

    useEffect(() => {
        document.body.classList.add('no-scroll');
        return () => {
            document.body.classList.remove('no-scroll');
        };
    }, []);

    const handleNavigation = (path) => {
        navigate(path, { state: { cartItems } });
        onClose(); // Close the overlay when navigating
    };
    
    
    return (
        <div className="cart-overlay">
            <div className="cart-overlay-content">
                <div className="cart-title">Cart</div>
                <button className="cart-overlay-close" onClick={onClose}>x</button>
                {cartItems.length > 0 ? (
                    <div className='cart-items'>
                    {cartItems.map((item, index) => (
                        <div key={index} className="cart-item">
                            <img src={item.image_URL} alt={item.productName} className="cart-item-image" />
                            <div className="cart-item-info">
                                <h3 className='cart-item-name'>
                                    {item.productName.split(' ')
                                        .map(word => word[0].toUpperCase() + word.slice(1).toLowerCase())
                                        .join(' ')}
                                </h3>
                                <p className='cart-item-price'>Price: ${item.productQuantity * item.retailPrice}</p>
                                <div className='cart-item-quantity'>
                                    <DecreaseQuantityButton product = {item}/>
                                    <span>{item.productQuantity}</span>
                                    <IncreaseQuantityButton product = {item}/>
                                </div> 
                            </div>
                        </div>

                    ))}
                    </div>

                    ):(
                        <div className="cart-empty-message">
                            <img src={meijer_logo} alt="meijer logo" />
                            <p>Your cart is currently empty.</p>
                            <p>Search or browse items to start shopping!</p>
                        </div>
                )}
                {cartItems.length > 0 && (
                    <div className="view-cart">
                        <button className="view-cart-button"onClick={() => handleNavigation('/CartPage')}>
                            View Cart
                        </button>
                        <EmptyCartButton/>
                    </div>
                )}
            </div>
        </div>
    );
}

export default CartOverlay;
