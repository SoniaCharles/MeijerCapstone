import './TierCarousel.css'
import React, { useState, useEffect } from "react";
// tier one badges
import badge_placeholder_one from "./assets/badge-placeholder-one.png"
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
// tier two badges
import badge_placeholder_two from "./assets/badge-placeholder-two.png"
import locked_two from "./assets/badge-tier-two-locked.png"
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
// tier three badges
import badge_placeholder_three from "./assets/badge-placeholder-three.png"
import locked_three from "./assets/badge-tier-three-locked.png"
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

import mperks from "./assets/mperks.png"
import StreakMeter from './StreakMeter';
import DonationMeter from './DonationMeter';
import TrackingPurpleCowBadges from './TrackingPurpleCowBadges';
import TrackingFreshBadges from './TrackingFreshBadges';
import TrackingFrederiksBadges from './TrackingFrederiksBadges';
import TrackingTrueGoodnessBadges from './TrackingTrueGoodnessBadges';
import TrackingPurpleCowBadges2 from './TrackingPurpleCowBadges2';
import TrackingFreshBadges2 from './TrackingFreshBadges2';
import TrackingFrederiksBadges2 from './TrackingFrederiksBadges2';
import TrackingTrueGoodnessBadges2 from './TrackingTrueGoodnessBadges2';
import TrackingPurpleCowBadges3 from './TrackingPurpleCowBadges3';
import TrackingFreshBadges3 from './TrackingFreshBadges3';
import TrackingFrederiksBadges3 from './TrackingFrederiksBadges3';
import TrackingTrueGoodnessBadges3 from './TrackingTrueGoodnessBadges3';


const TierCarousel = () => {
    const [purpleCow, setPurpleCow] = useState(0);
    const [trueGoodness, setTrueGoodness] = useState(0);
    const [frederiks, setFrederiks] = useState(0);
    const [fresh, setFresh] = useState(0);
    const [purpleCow2, setPurpleCow2] = useState(0);
    const [trueGoodness2, setTrueGoodness2] = useState(0);
    const [frederiks2, setFrederiks2] = useState(0);
    const [fresh2, setFresh2] = useState(0);
    const [purpleCow3, setPurpleCow3] = useState(0);
    const [trueGoodness3, setTrueGoodness3] = useState(0);
    const [frederiks3, setFrederiks3] = useState(0);
    const [fresh3, setFresh3] = useState(0);
    const [error, setError] = useState('');


    // Scroll function to control the carousel
    const scrollTiers = (offset) => {
        const carousel = document.getElementById('carousel-tiers');
        carousel.scrollBy({
            left: carousel.offsetWidth * offset,
            behavior: "smooth",
        });
    };

    const GetTotalCount= async () =>
    {
        const userID = localStorage.getItem('customerID');
        if (userID)
        {
            try {
                const response = await fetch('http://localhost:5293/mPerks/brandCount1/' + userID, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const data = await response.json();
                if (response.ok) 
                {
                    setPurpleCow(data.pc_count);
                    setFrederiks(data.fd_count);
                    setFresh(data.fs_count);
                    setTrueGoodness(data.tg_count);

                    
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
        GetTotalCount();
    }, []);

    const GetTotalCount2= async () =>
    {
        const userID = localStorage.getItem('customerID');
        if (userID)
        {
            try {
                const response = await fetch('http://localhost:5293/mPerks/brandCount2/' + userID, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const data = await response.json();
                if (response.ok) 
                {
                    setPurpleCow2(data.pc_count);
                    setFrederiks2(data.fd_count);
                    setFresh2(data.fs_count);
                    setTrueGoodness2(data.tg_count);


                    console.log("federiks count: ",data.fd_count );

                    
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
        GetTotalCount2();
    }, []);

    const GetTotalCount3= async () =>
    {
        const userID = localStorage.getItem('customerID');
        if (userID)
        {
            try {
                const response = await fetch('http://localhost:5293/mPerks/brandCount3/' + userID, {
                    method: 'GET',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });
                const data = await response.json();
                if (response.ok) 
                {
                    setPurpleCow3(data.pc_count);
                    setFrederiks3(data.fd_count);
                    setFresh3(data.fs_count);
                    setTrueGoodness3(data.tg_count);

                    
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
        GetTotalCount3();
    }, []);

    return(
        <div className="tier-carousel">
            <button class="scroll" onClick={() => scrollTiers(-1)}>&lt;</button>
            <div className="tier-categories" id="carousel-tiers">
                {/* Tier One */}
                <div className="tier">
                    <h2 className="tier-heading">Tier One</h2>
                    <div className="badges-meters">
                        <TrackingPurpleCowBadges pc = {purpleCow}/> 
                        <TrackingFreshBadges fs = {fresh}/>
                        <TrackingFrederiksBadges fd = {frederiks}/>
                        <TrackingTrueGoodnessBadges tg = {trueGoodness}/>
                    </div> 
                    <div className='all-badges'>
                        <div className="badges-earned">
                            <p className="badge-header">Badges Earned:</p>
                            <div class="badge-container">
                                <div class="badge">
                                    <img src={badge_placeholder_one}/>
                                    <p className="hidden-text">purple cow champion</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_one}/>
                                    <p className="hidden-text">fresh champion</p>
                                </div>
                                <div class="badge">
                                    <img src={freds_champ}/>
                                    <p>frederik's champion</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_one}/>
                                    <p className="hidden-text">true goodness champion</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_one}/>
                                    <p className="hidden-text">donation champion</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_one}/>
                                    <p className="hidden-text">century</p>
                                </div>
                                <div class="badge">
                                    <img src={newbie}/>
                                    <p>newbie</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_one}/>
                                    <p className="hidden-text">smart saver</p>
                                </div>
                                <div class="badge">
                                    {/* for alignment */}
                                </div>
                                <div class="badge">
                                    <img src={first_timer}/>
                                    <p >first timer</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_one}/>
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
                </div>
                {/* Tier Two */}
                <div className="tier">
                    <h2 className="tier-heading">Tier Two</h2>
                    <div className="badges-meters">
                        <TrackingPurpleCowBadges2 pc = {purpleCow2}/> 
                        <TrackingFreshBadges2 fs = {fresh2}/>
                        <TrackingFrederiksBadges2 fd = {frederiks2}/>
                        <TrackingTrueGoodnessBadges2 tg = {trueGoodness2}/>
                    </div> 
                    <div className='all-badges'>
                        <div className="badges-earned">
                            <p className="badge-header">Badges Earned:</p>
                            <div class="badge-container">
                                <div class="badge">
                                    <img src={badge_placeholder_two}/>
                                    <p className="hidden-text">purple cow master</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_two}/>
                                    <p className="hidden-text">fresh master</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_two}/>
                                    <p className="hidden-text">frederik's master</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_two}/>
                                    <p className="hidden-text">true goodness master</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_two}/>
                                    <p className="hidden-text">donation master</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_two}/>
                                    <p className="hidden-text">millenium</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_two}/>
                                    <p className="hidden-text">savvy saver</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_two}/>
                                    <p className="hidden-text">birthday shopper</p>
                                </div>
                                <div class="badge">
                                    {/* for alignment */}
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_two}/>
                                    <p className="hidden-text">night owl</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_two}/>
                                    <p className="hidden-text">early bird</p>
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
                                    <img src={locked_two}/>
                                    <p className="hidden-text">purple cow master</p>
                                    <div className="description">Complete tier one to unlock!</div>
                                </div>
                                <div class="badge">
                                    <img src={locked_two}/>
                                    <p className="hidden-text">fresh master</p>
                                    <div className="description">Complete tier one to unlock!</div>
                                </div>
                                <div class="badge">
                                    <img src={locked_two}/>
                                    <p className="hidden-text">frederik's master</p>
                                    <div className="description">Complete tier one to unlock!</div>
                                </div>
                                <div class="badge">
                                    <img src={locked_two}/>
                                    <p className="hidden-text">true goodness master</p>
                                    <div className="description">Complete tier one to unlock!</div>
                                </div>
                                <div class="badge">
                                    <img src={locked_two}/>
                                    <p className="hidden-text">donation master</p>
                                    <div className="description">Complete tier one to unlock!</div>
                                </div>
                                <div class="badge">
                                    <img src={locked_two}/>
                                    <p className="hidden-text">millenium</p>
                                    <div className="description">Complete tier one to unlock!</div>
                                </div>
                                <div class="badge">
                                    <img src={locked_two}/>
                                    <p className="hidden-text">savvy saver</p>
                                    <div className="description">Complete tier one to unlock!</div>
                                </div>
                                <div class="badge">
                                    <img src={locked_two}/>
                                    <p className="hidden-text">birthday shopper</p>
                                    <div className="description">Complete tier one to unlock!</div>
                                </div>
                                <div class="badge">
                                    {/* for alignment */}
                                </div>
                                <div class="badge">
                                    <img src={locked_two}/>
                                    <p className="hidden-text">night owl</p>
                                    <div className="description">Complete tier one to unlock!</div>
                                </div>
                                <div class="badge">
                                    <img src={locked_two}/>
                                    <p className="hidden-text">early bird</p>
                                    <div className="description">Complete tier one to unlock!</div>
                                </div>
                                <div class="badge">
                                    {/* for alignment */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Tier Three */}
                <div className="tier">
                    <h2 className="tier-heading">Tier Three</h2>
                    <div className="badges-meters">    
                        <TrackingPurpleCowBadges3 pc = {purpleCow3}/> 
                        <TrackingFreshBadges3 fs = {fresh3}/>
                        <TrackingFrederiksBadges3 fd = {frederiks3}/>
                        <TrackingTrueGoodnessBadges3 tg = {trueGoodness3}/>
                    </div>  
                    <div className='all-badges'>
                        <div className="badges-earned">
                            <p className="badge-header">Badges Earned:</p>
                            <div class="badge-container">
                                <div class="badge">
                                    <img src={badge_placeholder_three}/>
                                    <p className="hidden-text">purple cow legend</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_three}/>
                                    <p className="hidden-text">fresh legend</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_three}/>
                                    <p className="hidden-text">frederik's legend</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_three}/>
                                    <p className="hidden-text">true goodness legend</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_three}/>
                                    <p className="hidden-text">donation legend</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_three}/>
                                    <p className="hidden-text">eon</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_three}/>
                                    <p className="hidden-text">mega shopper</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_three}/>
                                    <p className="hidden-text">streak holder</p>
                                </div>
                                <div class="badge">
                                    {/* for alignment */}
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_three}/>
                                    <p className="hidden-text">big haul hero</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_placeholder_three}/>
                                    <p className="hidden-text">holiday hero</p>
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
                                    <img src={locked_three}/>
                                    <p className="hidden-text">purple cow legend</p>
                                    <div className="description">Complete tier two to unlock!</div>
                                </div>
                                <div class="badge">
                                    <img src={locked_three}/>
                                    <p className="hidden-text">fresh legend</p>
                                    <div className="description">Complete tier two to unlock!</div>
                                </div>
                                <div class="badge">
                                    <img src={locked_three}/>
                                    <p className="hidden-text">frederik's legend</p>
                                    <div className="description">Complete tier two to unlock!</div>
                                </div>
                                <div class="badge">
                                    <img src={locked_three}/>
                                    <p className="hidden-text">true goodness legend</p>
                                    <div className="description">Complete tier two to unlock!</div>
                                </div>
                                <div class="badge">
                                    <img src={locked_three}/>
                                    <p className="hidden-text">donation legend</p>
                                    <div className="description">Complete tier two to unlock!</div>
                                </div>
                                <div class="badge">
                                    <img src={locked_three}/>
                                    <p className="hidden-text">eon</p>
                                    <div className="description">Complete tier two to unlock!</div>
                                </div>
                                <div class="badge">
                                    <img src={locked_three}/>
                                    <p className="hidden-text">mega shopper</p>
                                    <div className="description">Complete tier two to unlock!</div>
                                </div>
                                <div class="badge">
                                    <img src={locked_three}/>
                                    <p className="hidden-text">streak holder</p>
                                    <div className="description">Complete tier two to unlock!</div>
                                </div>
                                <div class="badge">
                                    {/* for alignment */}
                                </div>
                                <div class="badge">
                                    <img src={locked_three}/>
                                    <p className="hidden-text">big haul hero</p>
                                    <div className="description">Complete tier two to unlock!</div>
                                </div>
                                <div class="badge">
                                    <img src={locked_three}/>
                                    <p className="hidden-text">holiday hero</p>
                                    <div className="description">Complete tier two to unlock!</div>
                                </div>
                                <div class="badge">
                                    {/* for alignment */}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <button class="scroll" onClick={() => scrollTiers(1)}>&gt;</button>
        </div>
  );
}

export default TierCarousel;