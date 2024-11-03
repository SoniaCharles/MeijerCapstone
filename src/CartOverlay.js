import './CartOverlay.css';
import React, {  useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import meijer_logo from './assets/meijer_logo.png'
import DecreaseQuantityButton from './components/DecreaseQuantityButton';
import IncreaseQuantityButton from './components/IncreaseQuantityButton';
import EmptyCartButton from './components/EmptyCartButton';
import CartPage from './CartPage'

// teir 1
import pc_champ from "./assets/badge-pc-champ.png"
import fresh_champ from "./assets/badge-fresh-champ.png"
import freds_champ from "./assets/badge-freds-champ.png"
import tg_champ from "./assets/badge-tg-champ.png"
import century from "./assets/badge-century.png"
import donation_champ from "./assets/badge-donation-champ.png"
import first_timer from "./assets/badge-first-timer.png"
import welcome_back from "./assets/badge-welcome-back.png"

// teir 2
import millennium from "./assets/millenium.png"
import freds_master from  "./assets/frederiks-master.png"
import fresh_master from "./assets/fresh-master.png"
import pc_master from "./assets/purple-cow-master.png"
import tg_master from "./assets/true-goodness-master.png"
import donation_master from "./assets/donation-master.png"

//teir 3
import eon from "./assets/eon.png"
import freds_legend from  "./assets/frederiks-legend.png"
import fresh_legend from "./assets/fresh-legend.png"
import pc_legend from "./assets/purple-cow-legend.png"
import tg_legend from "./assets/true-goodness-legend.png"
import donation_legend from "./assets/donation-legend.png"



function CartOverlay({ cartItems, userID, onClose }) {
    const [mPerkPoints, setmPerksPoints] = useState(0);
    const [TotalPrice, setTotalPrice] = useState(0.00);
    const [DonationPrice, setDonationPrice] = useState(0.00);
    const [Badges, setBadges] = useState([]);
    const [error, setError] = useState('');

    const badge_to_image = 
    {
        // teir 1 images
        "Century" : century,
        "Frederiks Champion" : freds_champ,
        "Fresh Champion" : fresh_champ,
        "Purple Cow Champion" : pc_champ,
        "True Goodness Champion" : tg_champ,
        "Donation Champion" : donation_champ,
        "First timer" : first_timer,
        "Welcome Back" : welcome_back,
        
        // teir 2 images
        "Millennium": millennium,
        "Frederiks Master": freds_master,
        "Fresh Master" : fresh_master,
        "Purple Cow Master" : pc_master,
        "True Goodness Master" : tg_master,
        "Donation Master": donation_master, 

        // teir 3 images
        "Eon": eon,
        "Frederiks Legend": freds_legend,
        "Fresh Legend" : fresh_legend,
        "Purple Cow Legend" : pc_legend,
        "True Goodness Legend" : tg_legend,
        "Donation Legend": donation_legend, 

    }

    const navigate = useNavigate();

    useEffect(() => {
        document.body.classList.add('no-scroll');
        return () => {
            document.body.classList.remove('no-scroll');
        };
    }, []);

    const handleNavigation = (path) => {
        navigate(path, { state: { cartItems, mPerkPoints, TotalPrice, DonationPrice ,Badges , userID } });
        onClose(); // Close the overlay when navigating
    };

    const GetmPerkPoints = async () =>
    {
<<<<<<< HEAD
        try {
            const response = await fetch('https://mperks-simplygive24-backend-atekbqh6gwdkgffj.eastus2-01.azurewebsites.net/cart/mPerksPoints', {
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
=======
        if (userID)
        {
            try {
                const response = await fetch('http://localhost:5293/cart/mPerksPoints/' + userID, {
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
>>>>>>> main
            }

        }
        
    }

    useEffect(() => {
        GetmPerkPoints();
    }, [cartItems]);
    
    const GetBadges = async (teir) =>
    {
<<<<<<< HEAD
        try {
            const response = await fetch('https://mperks-simplygive24-backend-atekbqh6gwdkgffj.eastus2-01.azurewebsites.net/cart/BadgesTriggered', {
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
=======
        var str = teir.toString();
        if (userID)
        {
            try {
                const response = await fetch('http://localhost:5293/cart/BadgesTriggered' + str + '/' + userID, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const data = await response.json();
                console.log('Badges Triggered ', data);
                if (response.ok) 
                {
                    if ( data.length < 6)
                    {
                        setBadges(data);
                    }
                    else 
                    {
                        GetBadges(teir+1);
                    }
                    
                } else {
                   setError(data.messsage); 
                }
            } catch (err) {
                console.error('Error sending badges data', err);
                setError('An error occurred.');
>>>>>>> main
            }
        }
        
    }

    useEffect(() => {
        GetBadges(1);
    }, [cartItems]);
    


    const GetTotalPrice = async () =>
    {
<<<<<<< HEAD
        try {
            const response = await fetch('https://mperks-simplygive24-backend-atekbqh6gwdkgffj.eastus2-01.azurewebsites.net/cart/CartValue', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            const data = await response.json();
            if (response.ok) 
            {
                setTotalPrice(data);
            } else {
               setError(data.messsage); 
=======
        if (userID)
        {
            try {
                const response = await fetch('http://localhost:5293/cart/CartValue/' + userID, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const data = await response.json();
                if (response.ok) 
                {
                    setTotalPrice(data);
                } else {
                   setError(data.messsage); 
                }
            } catch (err) {
                console.error('Error sending total price data', err);
                setError('An error occurred.');
>>>>>>> main
            }
        }
       
    }
    useEffect(() => {
        GetTotalPrice();
    }, [cartItems]);

    const GetDonationPrice = async () =>
    {
<<<<<<< HEAD
        try {
            const response = await fetch('https://mperks-simplygive24-backend-atekbqh6gwdkgffj.eastus2-01.azurewebsites.net/cart/DonationValue', {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            const data = await response.json();
            if (response.ok) 
            {
                setDonationPrice(data);
            } else {
               setError(data.messsage); 
=======
        if (userID)
        {
            try {
                const response = await fetch('http://localhost:5293/cart/DonationValue/' + userID, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const data = await response.json();
                if (response.ok) 
                {
                    setDonationPrice(data);
                } else {
                   setError(data.messsage); 
                }
            } catch (err) {
                console.error('Error sending total price data', err);
                setError('An error occurred.');
>>>>>>> main
            }
        }
        
    }
    useEffect(() => {
        GetDonationPrice();
    }, [cartItems]);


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
                                <p className='cart-item-price'>Price: $ {(item.productQuantity * item.retailPrice).toFixed(2)}</p>
                                <div className='cart-item-quantity'>
                                    <DecreaseQuantityButton product = {item} userID = {item.customerID}/>
                                    <span>{item.productQuantity}</span>
                                    <IncreaseQuantityButton product = {item} userID = {item.customerID}/>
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
                    <div className='Donation-value'>
                        <p>
                            Thanks to you, <strong>${DonationPrice}</strong>
                        </p>
                        <p>
                            has been donated to, <Link to="/SimplyGive">Simply Give.</Link>
                        </p>
                        <br></br>
                        <p>
                            Your donation: <strong>${(DonationPrice * 0.85).toFixed(2)}</strong>
                        </p>
                        <p>
                            Meijer's Contribution Match: <strong>${(DonationPrice * 0.15).toFixed(2)}</strong>
                        </p>
                    </div>
                )}
                {cartItems.length > 0 && (
                    <div className='Badges'>
                        {Badges.map((item, index) => (
                            <img key = {index} src={badge_to_image[item]} alt={item} className="badge-image" />

                        ))}
                    </div>
                )}
                {cartItems.length > 0 && (<div className='mPerks-Points-view'> mPerks Points: {mPerkPoints} </div>)}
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
