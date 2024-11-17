import './CartOverlay.css';
import React, {  useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useClickAway } from 'react-use';
import meijer_logo from './assets/meijer_logo.png'
import DecreaseQuantityButton from './components/DecreaseQuantityButton';
import IncreaseQuantityButton from './components/IncreaseQuantityButton';
import EmptyCartButton from './components/EmptyCartButton';
import CartPage from './CartPage'
import SkeletonLoader from './components/Skeleton';
import { Row, Col } from 'react-bootstrap';


// tier 1
import pc_champ from "./assets/badge-pc-champ.png"
import fresh_champ from "./assets/badge-fresh-champ.png"
import freds_champ from "./assets/badge-freds-champ.png"
import tg_champ from "./assets/badge-tg-champ.png"
import century from "./assets/badge-century.png"
import donation_champ from "./assets/badge-donation-champ.png"
import first_timer from "./assets/badge-first-timer.png"
import welcome_back from "./assets/badge-welcome-back.png"
import smart_saver from "./assets/badge-smart-saver.png"

// tier 2
import pc_master from "./assets/purple-cow-master.png"
import fresh_master from "./assets/fresh-master.png"
import freds_master from "./assets/frederiks-master.png"
import tg_master from "./assets/true-goodness-master.png"
import donation_master from "./assets/donation-master.png"
import millenium from "./assets/millenium.png"
import savvy_saver from "./assets/savvy-saver.png"
import bday_shopper from "./assets/birthday-shopper.png"
import night_owl from "./assets/night-owl.png"
import early_bird from "./assets/early-bird.png"

//tier 3
import pc_legend from "./assets/purple-cow-legend.png"
import fresh_legend from "./assets/fresh-legend.png"
import freds_legend from "./assets/frederiks-legend.png"
import tg_legend from "./assets/true-goodness-legend.png"
import donation_legend from "./assets/donation-legend.png"
import eon from "./assets/eon.png"
import mega_shopper from "./assets/mega-shopper.png"
import streak_holder from "./assets/streak-holder.png"
import haul_hero from "./assets/big-haul-hero.png"
import holiday_hero from "./assets/holiday-hero.png"

function CartOverlay({ cartItems, userID, onClose, setDiscount }) {
    const [mPerkPoints, setmPerksPoints] = useState(0);
    const [TotalPrice, setTotalPrice] = useState(0.00);
    const [DonationPrice, setDonationPrice] = useState(0.00);
    const [Badges, setBadges] = useState([]);
    const [loading, setLoading] = useState(true);

    const [error, setError] = useState('');

    const badge_to_image = 
    {
        // tier 1 images
        "Century" : century,
        "Frederiks Champion" : freds_champ,
        "Fresh Champion" : fresh_champ,
        "Purple Cow Champion" : pc_champ,
        "True Goodness Champion" : tg_champ,
        "Donation Champion" : donation_champ,
        "First Timer" : first_timer,
        "Welcome Back" : welcome_back,
        "Smart Saver" : smart_saver,
        
        // tier 2 images
        "Millennium": millenium,
        "Frederiks Master": freds_master,
        "Fresh Master" : fresh_master,
        "Purple Cow Master" : pc_master,
        "True Goodness Master" : tg_master,
        "Donation Master": donation_master, 
        "Birthday Shopper": bday_shopper,
        "Early Bird": early_bird,
        "Night Owl" :night_owl,
        "Savvy Saver": savvy_saver,

        // tier 3 images
        "Eon": eon,
        "Frederiks Legend": freds_legend,
        "Fresh Legend" : fresh_legend,
        "Purple Cow Legend" : pc_legend,
        "True Goodness Legend" : tg_legend,
        "Donation Legend": donation_legend, 
        "Holiday Hero" : holiday_hero,
        "Mega Shopper" : mega_shopper,
        "Big Haul Hero" : haul_hero,
        "Streak Holder" : streak_holder,

        // tier 4 images
        // "Keyes Club" : 


    }

    const navigate = useNavigate();
    const overlayRef = useRef(null);

    useClickAway(overlayRef, () => {
        onClose();
    });

    useEffect(() => {
        document.body.classList.add('no-scroll');
        return () => {
            document.body.classList.remove('no-scroll');
        };
    }, []);

    const GetmPerkPoints = async () =>
    {
        if (userID)
        {
            try {
                const response = await fetch('http://localhost:5293/cart/mPerksPoints/' + userID, {
                    method: 'GET',
                });
                const data = await response.json();
                if (response.ok) 
                {
                    return data;
                } else {
                   setError(data.messsage); 
                }
            } catch (err) {
                console.error('Error sending mPerk points data', err);
                setError('An error occurred.');
            }

        }
        
    }


    const getCountOfBadges = async (tier) =>
    {
        if (userID)
        {
            try {
                const response = await fetch('http://localhost:5293/badge/count/' + userID + '/' + tier, {
                    method: 'GET',
                });
                const data = await response.json();
                if (response.ok) 
                {
                    return data;
                } else {
                   setError(data.messsage); 
                }
            } catch (err) {
                console.error('Error sending mPerk points data', err);
                setError('An error occurred.');
            }

        }
        
    }
    
  
    const handleNavigation = (path) => {
        navigate(path, { state: { cartItems, mPerkPoints, TotalPrice, DonationPrice , userID } });
        onClose(); // Close the overlay when navigating
    };

    
    const GetBadges = async (teir) =>
    {
        var str = teir.toString();
        if (userID)
        {
            try {
                const response = await fetch('http://localhost:5293/cart/BadgesTriggered' + str + '/' + userID, {
                    method: 'GET',
                });
                const data = await response.json();
                console.log("in tire: ", teir);
                if (response.ok) 
                {
                    var change_tier = await getCountOfBadges(teir);
                    console.log("badges_triggered: ", data);
                    if (!change_tier)
                    {
                        var coupon_points = localStorage.getItem("mPerksCoupon");
                        console.log("mperk coupon points : ", coupon_points);
                        var badges_triggered = data;
                        if (localStorage.getItem("FirstCouponCheck") == "true")
                        {
                            badges_triggered.push("Smart Saver");
                        }
                        var points = await GetmPerkPoints() ;
                        if (teir == 1)
                        {
                            points += 150 * badges_triggered.length;
                        }
                        if (teir == 2)
                        {
                            points += 300 * badges_triggered.length;
                        }
                        if (teir == 3)
                        {
                            points += 500 * badges_triggered.length;
                        }
                        if (coupon_points == 1 )
                        {
                            points += points;
                        }
                        setmPerksPoints(points);
                        setBadges(badges_triggered);
                        setLoading(false);
                    }
                    else
                    {
                        GetBadges(teir+1);
                    }
                } 
                else 
                {
                   setError(data.messsage); 
                }
            } catch (err) {
                console.error('Error sending badges data', err);
                setError('An error occurred.');
            }
        }
        
    }

    useEffect(() => {
        GetBadges(1);
    }, [cartItems]);
    


    const GetTotalPrice = async () =>
    {
        if (userID)
        {
            try {
                const response = await fetch('http://localhost:5293/cart/CartValue/' + userID, {
                    method: 'GET',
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
            }
        }
       
    }
    useEffect(() => {
        GetTotalPrice();
    }, [cartItems]);

    const GetDonationPrice = async () =>
    {
        if (userID)
        {
            try {
                const response = await fetch('http://localhost:5293/cart/DonationValue/' + userID, {
                    method: 'GET',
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
            }
        }
        
    }
    useEffect(() => {
        GetDonationPrice();
    }, [cartItems]);


    return (
        <div className="cart-overlay">
            <div className="cart-overlay-content" ref={overlayRef}>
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
                                    <DecreaseQuantityButton product = {item} userID = {item.customerID} setDiscount = {setDiscount}/>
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
                            Thanks to you, <strong>${DonationPrice.toFixed(2)}</strong>
                        </p>
                        <p>
                            has been donated to{' '}
                            <span
                                className="simply-give-link-cart"
                                onClick={() => {
                                    navigate('/SimplyGive');
                                    onClose();
                                }}
                            >
                                Simply Give.
                            </span>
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
                        {loading ? (
                            <Col className='loader'>
                                <SkeletonLoader />
                            </Col>
                        ) : (
                        Badges.map((item, index) => (
                            <img key = {index} src={badge_to_image[item]} alt={item} className="badge-image" />)) 
                        )}
                    </div>
                    )}
                    
                {cartItems.length > 0 && (<div className='mPerks-Points-view'> mPerks Points: {mPerkPoints} </div>)}
                {cartItems.length > 0 && (
                    <p className="item-price">
                        Item Total: ${TotalPrice.toFixed(2)}
                    </p>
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
