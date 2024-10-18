import './CartPage.css';
import React, {  useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom'; // Import useLocation to access the state
import meijer_logo from './assets/meijer_logo.png';
import CheckoutButton from './components/CheckoutButton';
import EmptyCartButton from './components/EmptyCartButton';
import store from './app/store';
import { Provider } from 'react-redux';
import pc_champ from "./assets/badge-pc-champ.png"
import fresh_champ from "./assets/badge-fresh-champ.png"
import freds_champ from "./assets/badge-freds-champ.png"
import tg_champ from "./assets/badge-tg-champ.png"
import century from "./assets/badge-century.png"
import donation_champ from "./assets/badge-donation-champ.png"

function CartPage() {
    const [mPerkPoints, setmPerksPoints] = useState(0);
    const [TotalPrice, setTotalPrice] = useState(0.0);
    const [Badges, setBadges] = useState([]);
    const [error, setError] = useState('');

    const badge_to_image = 
    {
        "Century" : century,
        "Frederiks Champion" : freds_champ,
        "Fresh Champion" : fresh_champ,
        "Purple Cow Champion" : pc_champ,
        "True Goodness Champion" : tg_champ,
        "Donation Champion" : donation_champ,

    }

    const location = useLocation(); // Access the location object
    const cartItems = location.state?.cartItems || []; // Get cartItems from state

    const navigate = useNavigate();

    const handleNavigate = () => {
        navigate('/OrderConfirmation'); // Navigates to the /about page
    };
    
    const GetmPerkPoints = async () =>
        {
            try {
                const response = await fetch('http://localhost:5293/cart/mPerksPoints', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const data = await response.json();
                console.log('mPerk points: ', data);
                if (response.ok) 
                {
                    setmPerksPoints(data);
                } else {
                   setError(data.messsage); 
                }
            } catch (err) {
                console.error('Error sending mPerk points data', err);
                setError('An error occurred.');
            }
        }
    
        useEffect(() => {
            GetmPerkPoints();
            const interval = setInterval(GetmPerkPoints, 900);
            return() => clearInterval(interval);
        }, []);
        
        const GetBadges = async () =>
        {
            try {
                const response = await fetch('http://localhost:5293/cart/BadgesTriggered', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const data = await response.json();
                console.log('Badges Triggered ', data);
                if (response.ok) 
                {
                    setBadges(data);
                } else {
                   setError(data.messsage); 
                }
            } catch (err) {
                console.error('Error sending badges data', err);
                setError('An error occurred.');
            }
        }
    
        useEffect(() => {
            GetBadges();
        }, [cartItems]);
    
        const GetTotalPrice = async () =>
        {
            try {
                const response = await fetch('http://localhost:5293/cart/CartValue', {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const data = await response.json();
                console.log('Total Price ', data);
                if (response.ok) 
                {
                    setTotalPrice(data);
                } else {
                   setError(data.messsage); 
                }
            } catch (err) {
                console.error('Error sending total price data', err);
                setError('An error occurred.');
            }
        }
        useEffect(() => {
            GetTotalPrice();
        }, [cartItems]);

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
                                    <p className='cart-item-quantity'>
                                        Quantity: {item.productQuantity}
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
            </div>
            <div className="rewards-page">
                <div className="rewards-page-title">Rewards</div>
                <div className='rewards-page-content'>
                    {cartItems.length > 0 && (
                        <div className='Badges'>
                            {Badges.map((item, index) => (
                                <img key = {index} src={badge_to_image[item]} alt={item} className="badge-image" />

                            ))}
                        </div>
                    )}
                    {cartItems.length > 0 && (<div className='mPerks-Points-view'> mPerks Points: {mPerkPoints} </div>)}
                </div>  
            </div>
            <div className="checkout">
                <div className="checkout-title">
                    <h3>Order Summary</h3>
                </div>
                <p className="cart-page-item-price">
                    Item Total: ${TotalPrice}
                    Tax: ${TotalPrice * 1.06}

                </p>
                <Provider store={store}>
                    <CheckoutButton /> 
                </Provider>
            </div>
        </div>
    );
}

export default CartPage;

