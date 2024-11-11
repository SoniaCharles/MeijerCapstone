import './mPerks.css'
import React, { useEffect } from 'react'
import {useState} from 'react';
import { Link, useNavigate } from 'react-router-dom';
import bronze_star from "./assets/bronze-star.png";
import silver_star from "./assets/silver-star.png";
import gold_star from "./assets/gold-star.png";
import plati_star from "./assets/gold-star.png";

import mperks from "./assets/mperks.png"
import m_transparent from "./assets/m-transparent.png"
import StreakMeter from './StreakMeter';
import DonationMeter from './DonationMeter';
import TrackingPurpleCowBadges from './TrackingPurpleCowBadges';
import TrackingFreshBadges from './TrackingFreshBadges';
import TrackingFrederiksBadges from './TrackingFrederiksBadges';
import TierCarousel from './TierCarousel';
import MPerksHistory from './components/mPerksHistory';
import ApplyCouponButton from './components/ApplyCouponButton';

function MPerks({setDiscount}) {
    const [activeTab, setActiveTab] = useState('badges');
    const [orderOverlayVisible, setOrderOverlayVisible] = useState(false);
    const [couponOverlayVisible, setCouponOverlayVisible] = useState(false);
    const [mPerksPoints, setMperks] = useState(0);
    const [level, setLevel] = useState('');
    const [currentCoupons, setCoupons] = useState([]);
    const [userId, setUserId] = useState('');
    const [donation, setDonation] = useState(0.00);
    const [levelNo, setLevelNo] = useState();
    const [streak, setStreak] = useState(0);
    const [startLevel, setStarLevel] = useState('');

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
            setStarLevel(bronze_star);
        }
        if (level == "Silver")
        {
            level_num = 2;
            setStarLevel(silver_star);
        }
        if (level == "Gold")
        {
            level_num = 3;
            setStarLevel(gold_star);
        }
        if (level == "Platinum")
        {
            level_num = 4;
            setStarLevel(bronze_star);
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

    useEffect(() =>
    {
        console.log("the level number :" , levelNo);
    },[levelNo])


    

    return (
        <div>
            <div className="mperks-about-banner">
                <h2 className="mperks-about-title">Meijer is commited to making an impact across local communities.</h2>
                <p className="mperks-about-info">mPerks users can begin making a difference by supporting our Simply Give program by shopping Meijer brands first.</p>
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
                </div>
                <div className="points">
                    <img src={startLevel} className="star-image" alt="star" />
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
                                    <p><b>Total quantity</b></p>
                                </div>
                                <div className="items-col">
                                    <p><b>Items</b></p>
                                </div>
                            </div>
                            <div className="scrollable-oh">
                                <MPerksHistory />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Coupon Overlay */}
            {couponOverlayVisible && (
                <div className="overlay-mperks">
                    <div className="overlay-coupons-content">
                        <button className="overlay-close-coupon" onClick={CloseCouponOverlay}>x</button>
                        <p className="coupon-title">Coupons</p>
                        <div className="Coupons">
                            {currentCoupons.length > 0 ? (
                                <div>
                                {currentCoupons.map((item, index) => (
                                    <div key = {index} className='coupon-content'>
                                        <img src={m_transparent}></img>
                                        <div className="coupon-text-button">
                                            <p className='coupon-names'> {item.couponType} {item.couponCriteria} </p>
                                            {/* <button className='coupon-apply-button'>Apply</button> */}
                                            <ApplyCouponButton userID = {userId} couponType = {item.couponType} couponCriteria = {item.couponCriteria} level = {levelNo} setDiscount = {setDiscount}/>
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
                        <TierCarousel />
                    </div>
                )}

                {/* streaks tab */}
                {activeTab === 'streaks' && (
                    <div className="streaks-tab-content">
                         <h1 className="tab-header">Streak Tracker</h1>
                         <p>You've shopped at Meijer {streak} times this year.</p>
                         <StreakMeter streak = {streak}/>
                    </div>
                )}

                {/* donations tab */}
                {activeTab === 'donations' && (
                    <div className="donations-tab-content">
                        <h1>Donation Tracker</h1>
                        <p>Thanks to you, <strong>${donation}</strong>, has been donated through <br></br> <Link to='/SimplyGive'>Simply Give</Link> to those in need.</p>
                        <DonationMeter donation = {donation}/>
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