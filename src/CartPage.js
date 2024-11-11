import './CartPage.css';
import React, {  useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom'; // Import useLocation to access the state
import meijer_logo from './assets/meijer_logo.png';
import CheckoutButton from './components/CheckoutButton';
import store from './app/store';
import { Provider } from 'react-redux';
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
import m_transparent from "./assets/m-transparent.png"
import ApplyCouponButton from './components/ApplyCouponButton';
import { useEffectOnce } from 'react-use';

function CartPage({discount, setDiscount}) {
    const [error, setError] = useState('');
    const [subTotal, setSubTotal] = useState(0.00);
    const [estimatedTotal, setEstimatedTotal] = useState(0.00);
    const [discountTotal, setDiscountTotal] = useState(0.00);
    const [couponOverlayVisible, setCouponOverlayVisible] = useState(false);
    const [mPerksPoints, setMperks] = useState(0);
    const [level, setLevel] = useState('');
    const [currentCoupons, setCoupons] = useState([]);
    const [userId, setUserId] = useState('');
    const [donation, setDonation] = useState(0.00);
    const [levelNo, setLevelNo] = useState(1);
    const [streak, setStreak] = useState(0);
    const [Badges, setBadges] = useState([]);
    const [loading, setLoading] = useState(true);
    const [points, setPoints] = useState(0);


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
          "Savvy Saver": savvy_saver,
          "Early Bird": early_bird,
          "Night Owl" :night_owl,
  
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


    }

    const OpenCouponOverlay = () => {
        setCouponOverlayVisible(true);
        document.body.style.overflow = 'hidden';
    };
    
    const CloseCouponOverlay = () => {
        setCouponOverlayVisible(false);
        document.body.style.overflow = '';
    };

    const location = useLocation(); // Access the location object
    const {cartItems, mPerkPoints, TotalPrice, DonationPrice, userID} = location.state || {}; // Get cartItems from state

    const navigate = useNavigate();

    const handleNavigate = () => {
        navigate('/OrderConfirmation')
    };
    const GetSubTotal = async () =>
    {
        try {
            const response = await fetch('http://localhost:5293/cart/SubTotal/' + userID, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            const data = await response.json();
            console.log(data);
            if (response.ok) 
            {
                setSubTotal(data);
            } else {
               setError(data.messsage); 
            }
        } catch (err) {
            console.error('Error sending subtotal price data', err);
            setError('An error occurred.');
        }
    }
    useEffect(() => {
        GetSubTotal();
    }, []);

    const GetEstimatedTotal = async () =>
    {
        try {
            const response = await fetch('http://localhost:5293/cart/EstimatedTotal/' + userID, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            const data = await response.json();
            console.log(data);
            if (response.ok) 
            {
                setEstimatedTotal(data);
            } else {
               setError(data.messsage); 
            }
        } catch (err) {
            console.error('Error sending estiamted price data', err);
            setError('An error occurred.');
        }
    }
    useEffect(() => {
        GetEstimatedTotal();
    }, []);


    useEffect(() =>
    {
        const discountValue = localStorage.getItem("discount");
        if (discountValue)
            setDiscountTotal(discountValue);

    }, [discount]);

    const mPerks = async () =>
        {
           const user = localStorage.getItem("customerID");
    
           if (user)
           {
                try
                {
                    const response = await fetch('http://localhost:5293/mPerks/' + user, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
    
                    });
                    const data = await response.json();
                    if (response.ok)
                    {
                        setMperks(data.mPerksPoints);
                        setLevel(data.level);
                        setDonation(data.donation);
                        setStreak(data.streak);
                        
                    }
                }
                catch(err)
                {
                    console.log("Error providing the mPerks points: ", err);
                }
    
           }
        }
    
        useEffect(() =>
        {
            mPerks();
    
        },[])
    
        const Coupons = async () => {
            const user = localStorage.getItem("customerID");
            var level_num = 1;
            if (level == "Bronze")
            {
                level_num = 1;
            }
            if (level == "Silver")
            {
                level_num = 2;
            }
            if (level == "Gold")
            {
                level_num = 3;
            }
            if (level == "Platinum")
            {
                level_num = 4;
            }
            try {
                const response = await fetch('http://localhost:5293/coupons/GetCoupons/' + level_num + '/' + user, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const data = await response.json();
                if (response.ok)
                {
                    setLevelNo(level_num);
                    setCoupons(data);
                }
            } catch (err) {
                console.error('Error sending coupons', err);
            }
        };
    
    
        useEffect(() =>
        {
            Coupons();
        }, [level]);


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
                        var badges_triggered = data;
                        var mp = mPerkPoints ;
                        if (localStorage.getItem("FirstCouponCheck") == "true")
                        {
                            badges_triggered.push("Smart Saver");
                            mp += 150;
                        }
                        console.log("the badges in cart page: ", badges_triggered);
                        
                        setPoints(mp);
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
    }, [Badges]);
    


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
                                        Price: ${ (item.productQuantity * item.retailPrice).toFixed(2)}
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
                        <div className='cart-page-Badges'>
                            {loading ? (
                                <Col className='loader'>
                                    <SkeletonLoader />
                                </Col>
                            ) : (
                            Badges.map((item, index) => (
                                <img key = {index} src={badge_to_image[item]} alt={item} className="cart-page-badge-image" />)) 
                            )}
                        </div>
                    )}
                    {cartItems.length > 0 && (<div className='cart-page-mPerks-Points-view'> mPerks Points: {points} </div>)}
                    {cartItems.length > 0 && (
                        <div className='cart-page-Donation-value'>
                            <p>
                                Thanks to you, <strong>${DonationPrice}</strong>
                            </p>
                            <p>
                                has been donated to <Link to="/SimplyGive">Simply Give.</Link>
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
                </div>  
            </div>

            {/* Coupon Overlay */}
            {couponOverlayVisible && (
                <div className="overlay-mperks">
                    <div className="overlay-coupons-content">
                        <button className="overlay-close" onClick={CloseCouponOverlay}>x</button>
                        <p className="coupon-title">Coupons</p>
                        <div className='Coupons'>
                            {currentCoupons.length > 0 ? (
                                <div>
                                {currentCoupons.map((item, index) => (
                                    <div key = {index} className='coupon-content'>
                                        <img src={m_transparent}></img>
                                        <div className="coupon-text-button">
                                            <p className='coupon-names'> {item.couponType} {item.couponCriteria} </p>
                                            {/* <button className='coupon-apply-button'>Apply</button> */}
                                            <ApplyCouponButton className='coupon-apply-button' userID = {userID} couponType = {item.couponType} couponCriteria = {item.couponCriteria} level = {levelNo} setDiscount = {setDiscount} onDiscountApplied={CloseCouponOverlay}/>
                                        </div>
    
                                </div>
                                ))}
                                </div>
                            ):
                            (
                                <p className='no-coupons'> NO COUPONS TO DISPLAY </p>
                            )}
                            
                        </div>
                    </div>
                </div>
            )}   

            <div className="checkout">
                <div className="checkout-title">
                    <h3>Order Summary</h3>
                </div>
                <p className="cart-page-item-price">
                    Item Total: ${TotalPrice}
                    <p className='cart-page-item-tax'> Tax: ${(TotalPrice * 0.06).toFixed(2)}</p>
                </p>
                <hr></hr>
                <p className="cart-page-item-price">
                    Subtotal ${(subTotal).toFixed(2)}
                </p>
                <hr></hr>
                <p className="cart-page-item-price">
                    Total Savings: -${(parseFloat(discountTotal)).toFixed(2)}
                </p>
                <hr></hr>
                <p className="cart-page-coupons">
                    <button
                        onClick={OpenCouponOverlay}
                        disabled={currentCoupons.length === 0} // Disable button if no coupons are available
                        className={currentCoupons.length === 0 ? 'disabled-button' : 'apply-coupons-button'}
                    >
                        Apply Coupons
                    </button>
                </p>
                <hr></hr>
                <p className="cart-page-estimated-total">
                    Estimated Total: ${(subTotal - discountTotal).toFixed(2)}
                </p>
                
                {/* <Provider store={store}> */}
                <CheckoutButton cartItems = {cartItems} userID = {userID} TotalPrice = {(subTotal - discountTotal)} DonationPrice = {DonationPrice} mPerkPoints = {points} Badges = {Badges} discount = {discountTotal}/> 
               
            </div>
        </div>
    );
}

export default CartPage;

