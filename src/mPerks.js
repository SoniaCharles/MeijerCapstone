import './mPerks.css'
import React, { useEffect } from 'react'
import {useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import bronze_star from "./assets/bronze-star.svg";
import badge_placeholder from "./assets/badge-placeholder-one.png"
import pc_champ from "./assets/badge-pc-champ.png"
import fresh_champ from "./assets/badge-fresh-champ.png"
import freds_champ from "./assets/badge-freds-champ.png"
import tg_champ from "./assets/badge-tg-champ.png"
import century from "./assets/badge-century.png"
import donation_champ from "./assets/badge-donation-champ.png"
import smart_saver from "./assets/badge-smart-saver.png"
import newbie from './assets/badge-newbie.png'
import first_timer from "./assets/badge-first-timer.png"
import welcome_back from "./assets/badge-welcome-back.png"
import mperks from "./assets/mperks.png"
import StreakMeter from './StreakMeter';
import DonationMeter from './DonationMeter';
import TrackingPurpleCowBadges from './TrackingPurpleCowBadges';
import TrackingFreshBadges from './TrackingFreshBadges';
import TrackingFrederiksBadges from './TrackingFrederiksBadges';

import pc_icecream from './assets/pc-icecream.png';
import tg_cheese from './assets/tg-cheddar-cheese.jpg'
import tg_yogurt from './assets/tg-yogurt.png'
import fresh_fruit from './assets/fresh-fruit.jpg'
import frederiks_pasta from './assets/frederiks-pasta.jpg'
import MPerksHistory from './components/mPerksHistory';

import ApplyCouponButton from './components/ApplyCouponButton';

function MPerks() {
    const [activeTab, setActiveTab] = useState('badges');
    const [orderOverlayVisible, setOrderOverlayVisible] = useState(false);
    const [couponOverlayVisible, setCouponOverlayVisible] = useState(false);
    const [mPerksPoints, setMperks] = useState(0);
    const [level, setLevel] = useState('');
    const [currentCoupons, setCoupons] = useState([]);
    const [userId, setUserId] = useState('');
    const [levelNo, setLevelNo] = useState(1);

    const navigate = useNavigate();

    const handleTabClick = (tabName) => {
        setActiveTab(tabName);
        const element = document.getElementById(tabName);
        if (element) {
            element.scrollIntoView({ preventScroll: true });
        }
    };

    const OpenOrderOverlay = () => {
        setOrderOverlayVisible(true);
        document.body.style.overflow = 'hidden';
    };

    const CloseOrderOverlay = () => {
        setOrderOverlayVisible(false);
        document.body.style.overflow = '';
    };

    const OpenCouponOverlay = () => {
        setCouponOverlayVisible(true);
        document.body.style.overflow = 'hidden';
    };
    
    const CloseCouponOverlay = () => {
        setCouponOverlayVisible(false);
        document.body.style.overflow = '';
    };

    const OpenOrderHistory = () => {
        navigate('../OrderHistory')
        
    };


    useEffect(() =>
    {
        const fetchUser =  () =>
        {
            const user = localStorage.getItem("customerID");
            setUserId(user);
        }
        fetchUser();
    }, [])

    useEffect(() =>
    {
        console.log("here is the userid in mperks: ", userId);
    })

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
        var currLevel = 1;
        if (level == "Bronze")
        {
            currLevel = 1;
        }
        try {
            const response = await fetch('http://localhost:5293/coupons/GetCoupons/' + currLevel, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json',
                },
            });
            const data = await response.json();
            if (response.ok)
            {
                setCoupons(data);
            }
        } catch (err) {
            console.error('Error sending coupons', err);
        }
    };


    useEffect(() =>
    {
        Coupons();
    }, []);




    

    return (
        <div>
            <div className="mperks-about-banner">
                <h2 className="mperks-about-title">Meijer is commited to making an impact across local communities.</h2>
                <p className="mperks-about-info">Through a points system, mPerks users can keep a shopping streak or earn badges for specific milestones and increase their point total. Different levels of points recieve different promotions and rewards. mPerks users can begin making a difference by supporting our Simply Give program by shopping Meijer brands first.</p>
                <Link to="/SimplyGive" className="simply-give-link">
                    <p className="mperks-about-link">Learn more about Meijer’s Simply Give program </p>
                </Link>
            </div>
            <div className="mperks-shopping">
                <div>
                    <h3 className="shopping-status">{level} Level Shopper</h3>
                    <div className="order-history-button">
                        <button onClick={OpenOrderOverlay}>View mPerks History</button>
                    </div>
                    <div className="coupons-button">
                        <button onClick={OpenCouponOverlay}>View Rewards</button>
                    </div>
                    <div className="new-page-order-history-button">
                        <button onClick={OpenOrderHistory}>Order History</button>
                    </div>
                </div>
                <div className="points">
                    <img src={bronze_star} className="star-image" alt="star" />
                    <p className="point-count">{mPerksPoints} mPerks Points</p>
                </div>
            </div>

            {/* Order History Overlay */}
            {orderOverlayVisible && (
                <div className="overlay-mperks">
                    <div className="overlay-history-content">
                        <button className="overlay-close" onClick={CloseOrderOverlay}>x</button>
                        <div className="mperks-info">
                            <img className="mperks-graphic" src={mperks} />
                            {/* point total */}
                            <p className="point-total">{mPerksPoints}</p>
                            <p className="mperks-points">Your mPerks Points</p>
                        </div>
                        <div className="info-cols">
                            {/* Header Rows */}
                            <div className="info-row">
                                <div className="date-col">
                                    <p><b>Date</b></p>
                                </div>
                                <div className="total-col">
                                    <p><b>Total</b></p>
                                </div>
                                <div className="points-col">
                                    <p><b>Points</b></p>
                                </div>
                                <div className="donation-col">
                                    <p><b>Donations</b></p>
                                </div>
                                <div className="quantity-col">
                                    <p><b>Item Quantity</b></p>
                                </div>
                                <div className="items-col">
                                    <p><b>Items</b></p>
                                </div>
                            </div>
                            <div className="scrollable-oh">
                                <MPerksHistory />
                                {/* <div className="info-row grey">
                                    <div className="date-col">
                                        <p>10/21/24</p>
                                    </div>
                                    <div className="total-col">
                                        <p>$10.99</p>
                                    </div>
                                    <div className="points-col">
                                        <p className="point-addition">+100</p>
                                    </div>
                                    <div className="donation-col">
                                        <p>$0.00</p>
                                    </div>
                                    <div className="quantity-col">
                                        <p>3</p>
                                    </div>
                                    <div className="items-col">
                                        <div className="history-items grey">
                                            <div className="oh-item">
                                                <img src={tg_cheese} className="oh-item-image" />
                                                <p>$3.19</p>
                                                <p>x2</p>
                                            </div>
                                            <div className="oh-item">
                                                <img src={fresh_fruit} className="oh-item-image" />
                                                <p>$3.99</p>
                                                <p>x1</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="info-row grey">
                                    <div className="date-col">
                                        <p>10/21/24</p>
                                    </div>
                                    <div className="total-col">
                                        <p>$32.57</p>
                                    </div>
                                    <div className="points-col">
                                        <p className="point-addition">+320</p>
                                    </div>
                                    <div className="donation-col">
                                        <p>$5.24</p>
                                    </div>
                                    <div className="quantity-col">
                                        <p>5</p>
                                    </div>
                                    <div className="items-col">
                                        <div className="history-items grey">
                                            <div className="oh-item">
                                                <img src={frederiks_pasta} className="oh-item-image" />
                                                <p>$1.99</p>
                                                <p>x1</p>
                                            </div>
                                            <div className="oh-item">
                                                <img src={pc_icecream} className="oh-item-image" />
                                                <p>$3.29</p>
                                                <p>x1</p>
                                            </div>
                                            <div className="oh-item">
                                            <img src={fresh_fruit} className="oh-item-image" />
                                                <p>$3.99</p>
                                                <p>x1</p>
                                            </div>
                                            <div className="oh-item">
                                            <img src={tg_cheese} className="oh-item-image" />
                                                <p>$3.19</p>
                                                <p>x1</p>
                                            </div>
                                            <div className="oh-item">
                                                <img src={tg_yogurt} className="oh-item-image" />
                                                <p>$6.19</p>
                                                <p>x1</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="info-row grey">
                                    <div className="date-col">
                                        <p>10/21/24</p>
                                    </div>
                                    <div className="total-col">
                                        <p>$10.99</p>
                                    </div>
                                    <div className="points-col">
                                        <p className="point-addition">+100</p>
                                    </div>
                                    <div className="donation-col">
                                        <p>$0.00</p>
                                    </div>
                                    <div className="quantity-col">
                                        <p>3</p>
                                    </div>
                                    <div className="items-col">
                                        <div className="history-items grey">
                                            <div className="oh-item">
                                                <img src={tg_cheese} className="oh-item-image" />
                                                <p>$3.19</p>
                                                <p>x2</p>
                                            </div>
                                            <div className="oh-item">
                                                <img src={fresh_fruit} className="oh-item-image" />
                                                <p>$3.99</p>
                                                <p>x1</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="info-row grey">
                                    <div className="date-col">
                                        <p>10/21/24</p>
                                    </div>
                                    <div className="total-col">
                                        <p>$32.57</p>
                                    </div>
                                    <div className="points-col">
                                        <p className="point-addition">+320</p>
                                    </div>
                                    <div className="donation-col">
                                        <p>$5.24</p>
                                    </div>
                                    <div className="quantity-col">
                                        <p>5</p>
                                    </div>
                                    <div className="items-col">
                                        <div className="history-items grey">
                                            <div className="oh-item">
                                                <img src={frederiks_pasta} className="oh-item-image" />
                                                <p>$1.99</p>
                                                <p>x1</p>
                                            </div>
                                            <div className="oh-item">
                                                <img src={pc_icecream} className="oh-item-image" />
                                                <p>$3.29</p>
                                                <p>x1</p>
                                            </div>
                                            <div className="oh-item">
                                            <img src={fresh_fruit} className="oh-item-image" />
                                                <p>$3.99</p>
                                                <p>x1</p>
                                            </div>
                                            <div className="oh-item">
                                            <img src={tg_cheese} className="oh-item-image" />
                                                <p>$3.19</p>
                                                <p>x1</p>
                                            </div>
                                            <div className="oh-item">
                                                <img src={tg_yogurt} className="oh-item-image" />
                                                <p>$6.19</p>
                                                <p>x1</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="info-row grey">
                                    <div className="date-col">
                                        <p>10/21/24</p>
                                    </div>
                                    <div className="total-col">
                                        <p>$10.99</p>
                                    </div>
                                    <div className="points-col">
                                        <p className="point-addition">+100</p>
                                    </div>
                                    <div className="donation-col">
                                        <p>$0.00</p>
                                    </div>
                                    <div className="quantity-col">
                                        <p>3</p>
                                    </div>
                                    <div className="items-col">
                                        <div className="history-items grey">
                                            <div className="oh-item">
                                                <img src={tg_cheese} className="oh-item-image" />
                                                <p>$3.19</p>
                                                <p>x2</p>
                                            </div>
                                            <div className="oh-item">
                                                <img src={fresh_fruit} className="oh-item-image" />
                                                <p>$3.99</p>
                                                <p>x1</p>
                                            </div>
                                        </div>
                                    </div>
                                </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Coupon Overlay */}
            {couponOverlayVisible && (
                <div className="overlay-mperks">
                    <div className="overlay-coupons-content">
                        <button className="overlay-close" onClick={CloseCouponOverlay}>x</button>
                        <p className="coupon-title">Coupons</p>
                        <div className='Coupons'>
                            {currentCoupons.map((item, index) => (
                                <div className='coupon-content'>
                                    <p className='coupon-names'> {item.couponType} {item.couponCriteria} </p>
                                    {/* <button className='coupon-apply-button'>Apply</button> */}
                                    <ApplyCouponButton userID = {userId} couponType = {item.couponType} couponCriteria = {item.couponCriteria} level = {levelNo}/>

                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            <div className="mPerks-nav">
                <div className="rewards-nav">
                <button
                        className={`tab-name ${activeTab === 'badges' ? 'active' : ''}`}
                        onClick={() => handleTabClick('badges')}
                    >
                        Badges
                    </button>
                    <button
                        className={`tab-name ${activeTab === 'streaks' ? 'active' : ''}`}
                        onClick={() => handleTabClick('streaks')}
                    >
                        Streaks
                    </button>
                    <button
                        className={`tab-name ${activeTab === 'donations' ? 'active' : ''}`}
                        onClick={() => handleTabClick('donations')}
                    >
                        Donations
                    </button>
                </div>

                {/* badges tab */}
                {activeTab === 'badges' && (
                    <div className="badges tab-content">
                        <div className="badges-meters">
                            <TrackingPurpleCowBadges /> 
                            <TrackingFreshBadges />
                            <TrackingFrederiksBadges />
                        </div> 
                        <div className="badges-earned">
                            <p className="badge-header">Badges Earned:</p>
                            <div class="badge-container">
                                <div class="badge">
                                    <img src={badge_placeholder}/>
                                    <p className="hidden-text">purple cow champion</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder}/>
                                    <p className="hidden-text">fresh champion</p>
                                </div>
                                <div class="badge">
                                    <img src={freds_champ}/>
                                    <p>frederik's champion</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder}/>
                                    <p className="hidden-text">true goodness champion</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder}/>
                                    <p className="hidden-text">donation champion</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder}/>
                                    <p className="hidden-text">century</p>
                                </div>
                                <div class="badge">
                                    <img src={newbie}/>
                                    <p>newbie</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder}/>
                                    <p className="hidden-text">smart saver</p>
                                </div>
                                <div class="badge">
                                    {/* for alignment */}
                                </div>
                                <div class="badge">
                                    <img src={first_timer}/>
                                    <p>first timer</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder}/>
                                    <p className="hidden-text">welcome back</p>
                                </div>
                                <div class="badge">
                                    {/* for alignment */}
                                </div>
                            </div>
                        </div>
                        <div className="badges-to-collect">
                            <p className="badge-header">Badges To Collect:</p>
                            <div class="badge-container">
                                <div class="badge">
                                    <img src={pc_champ}/>
                                    <p>purple cow champion</p>
                                    <div className="description">Purchase 5 Purple Cow products to unlock this badge!</div>
                                </div>
                                <div class="badge">
                                    <img src={fresh_champ}/>
                                    <p>fresh champion</p>
                                    <div className="description">Purchase 5 Fresh products to unlock this badge!</div>
                                </div>
                                <div class="badge">
                                    <img src={freds_champ} className="collected"/>
                                    <p>frederik's champion</p>
                                    <div className="description">Purchase 5 Frederik's products to unlock this badge!</div>
                                </div>
                                <div class="badge">
                                    <img src={tg_champ}/>
                                    <p>true goodness champion</p>
                                    <div className="description">Purchase 5 True Goodness products to unlock this badge!</div>
                                </div>
                                <div class="badge">
                                    <img src={donation_champ}/>
                                    <p>donation champion</p>
                                    <div className="description">Reach $50 in donations to unlock this badge!</div>
                                </div>
                                <div class="badge">
                                    <img src={century}/>
                                    <p>century</p>
                                    <div className="description">Spend over $100 to unlock this badge!</div>
                                </div>
                                <div class="badge">
                                    <img src={newbie} className="collected"/>
                                    <p>newbie</p>
                                    <div className="description">Thank you for supporting Meijer by creating an mPerks account!</div>
                                </div>
                                <div class="badge">
                                    <img src={smart_saver}/>
                                    <p>smart saver</p>
                                    <div className="description">Use a coupon for the first time to unlock this badge!</div>
                                </div>
                                <div class="badge">
                                    {/* for alignment */}
                                </div>
                                <div class="badge">
                                    <img src={first_timer} className="collected" />
                                    <p>first timer</p>
                                    <div className="description">Place your first order to unlock this badge!</div>
                                </div>
                                <div class="badge">
                                    <img src={welcome_back}/>
                                    <p>welcome back</p>
                                    <div className="description">Place your second order to unlock this badge!</div>
                                </div>
                                <div class="badge">
                                    {/* for alignment */}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* streaks tab */}
                {activeTab === 'streaks' && (
                    <div className="streaks tab-content">
                         <h1>Streak Tracker</h1>
                         <StreakMeter />
                    </div>
                )}

                {/* donations tab */}
                {activeTab === 'donations' && (
                    <div className="donations tab-content">
                        <h1>Donation Tracker</h1>
                        <StreakMeter />
                    </div>
                )}
            </div>
        </div>
    );
}

// function openTab(event, tab) {
//     var tabContent = document.getElementByClassName('tab-content');
//     for (var i = 0; i < tabContent.length; i++) {
//         tabContent[i].style.display = 'none';
//     }
//     var tabName = document.getElementByClassName('tab-name');
//     for(var i = 0; i <tabName.length; i++) {
//         tabName[i].className = tabName[i].className.replace(' visible', '');
//     }
    
//     document.getElementbyId(tab).style.display = 'block';
//     event.currentTarget.className += ' active';
// }

export default MPerks;