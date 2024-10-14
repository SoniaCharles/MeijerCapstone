import './CartOverlay.css';
import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import meijer_logo from './assets/meijer_logo.png'
import DecreaseQuantityButton from './components/DecreaseQuantityButton';
import IncreaseQuantityButton from './components/IncreaseQuantityButton';
import EmptyCartLink from './components/EmptyCartLink';

function CartOverlay({ cartItems, onClose }) {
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
                {cartItems.length > 0 ? (
                    <div className='cart-items'>
                        <ul className="cart-item">
                            {cartItems.map((item, index) => (
                                <li key={index} className="cart-item-info">
                                    <img src={item.image_URL} alt={item.productName} className="cart-item-image" />
                                    <h3 className='cart-item-name'>{item.productName
                                        .split(' ')
                                        .map(word => word[0].toUpperCase() + word.slice(1).toLowerCase())
                                        .join(' ')}</h3>
                                    <p className='cart-item-price'>Price: ${item.productQuantity * item.retailPrice}</p>
                                    <div className='cart-item-quantity'>
                                        <DecreaseQuantityButton product = {item}/>
                                        <span>{item.productQuantity}</span>
                                        <IncreaseQuantityButton product = {item}/>
                                    </div> 
                                </li>
                            ))}
                            <div>
                                <EmptyCartLink/>
                                <button> CHECK OUT</button>
                            </div>
                        </ul>
                    </div>

                    ):(
                        <div className="cart-empty-message">
                            <img src={meijer_logo} alt="meijer logo" />
                            <p>Your cart is currently empty.</p>
                            <p>Search or browse items to start shopping!</p>
                        </div>
                )}
                
            </div>
        </div>
    );
}

export default CartOverlay;
