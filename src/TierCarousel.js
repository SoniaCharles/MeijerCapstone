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
    const [tier1, setTier1] = useState([]);
    const [tier1Count, setTier1Count] = useState(0);
    const [tier2, setTier2] = useState([]);
    const [tier2Count, setTier2Count] = useState(0);
    const [tier3, setTier3] = useState([]);



    const [error, setError] = useState('');


    var Tier_1_Badges = [
        {badgename: "Purple Cow Champion", description: "Purchase 5 Purple Cow products to unlock this badge!"},
        {badgename: "Fresh Champion", description: "Purchase 5 Fresh products to unlock this badge!"},
        {badgename: "Frederiks Champion", description: "Purchase 5 Frederik's products to unlock this badge!"},
        {badgename: "True Goodness Champion", description : "Purchase 5 True Goodness products to unlock this badge!"},
        {badgename: "Donation Champion", description: "Reach $50 in donations to unlock this badge!" },
        {badgename: "Century", description: "Spend over $100 to unlock this badge!"},
        {badgename: "New Bie", description : "Thank you for supporting Meijer by creating an mPerks account!"},
        {badgename: "Smart Saver",description: "Use a coupon for the first time to unlock this badge!" },
        {badgename: "First timer", description: "Place your first order to unlock this badge!"}, 
        {badgename: "Welcome Back", description: "Place your second order to unlock this badge!"}];
    

    var Tier_2_Badges = [
        {badgename: "Purple Cow Master", description: "Purchase 10 Purple Cow products to unlock this badge!"},
        {badgename: "Fresh Master", description: "Purchase 10 Fresh products to unlock this badge!"},
        {badgename: "Frederiks Master", description: "Purchase 10 Frederik's products to unlock this badge!"},
        {badgename: "True Goodness Master", description : "Purchase 10 True Goodness products to unlock this badge!"},
        {badgename: "Donation Master", description: "Reach $100 in donations to unlock this badge!" },
        {badgename: "Millennium", description: "Spend over $1000 to unlock this badge!"},
        {badgename: "Birthday Shopper", description : "Unlock this badge in your Birthday Month!"},
        {badgename: "Early Bird",description: "Make a purchase between 6AM and 9AM to unlock this badge!" },
        {badgename: "Night Owl", description: "Make a purchase between 9PM and 12AM to unlock this badge!"}, 
        {badgename: "Savvy Saver", description: "Save $100 using coupons to unlock this badge!"}];
    
    var Tier_3_Badges = [
        {badgename: "Purple Cow Legend", description: "Purchase 20 Purple Cow products to unlock this badge!"},
        {badgename: "Fresh Legend", description: "Purchase 20 Fresh products to unlock this badge!"},
        {badgename: "Frederiks Legend", description: "Purchase 20 Frederik's products to unlock this badge!"},
        {badgename: "True Goodness Legend", description : "Purchase 20 True Goodness products to unlock this badge!"},
        {badgename: "Donation Legend", description: "Reach $500 in donations to unlock this badge!" },
        {badgename: "Eon", description: "Spend over $5000 to unlock this badge!"},
        {badgename: "Holiday Hero", description : "Spend $2000 during the Holiday season to unlock this badge!"},
        {badgename: "Streak Holder",description: "Shop at Meijers for 12 consecutive months to unlock this badge!" },
        {badgename: "Mega Shopper", description: "Place 200 orders to unlock this badge!"}, 
        {badgename: "Big Haul Hero", description: "Make 10 purchases over $200 to unlock this badge!"}];

    
    const badge_to_image = 
        {
            // tier 1 images
            "Century" : century,
            "Frederiks Champion" : freds_champ,
            "Fresh Champion" : fresh_champ,
            "Purple Cow Champion" : pc_champ,
            "True Goodness Champion" : tg_champ,
            "Donation Champion" : donation_champ,
            "First timer" : first_timer,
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
                    var badges = Tier_1_Badges.map(x => ({
                        name: data.badges_Earned.includes(x.badgename) ? x.badgename : "",
                        image: data.badges_Earned.includes(x.badgename) ? badge_to_image[x.badgename] : badge_placeholder_one,
                        earned: data.badges_Earned.includes(x.badgename)}));
                        
                    setTier1(badges);
                    setTier1Count(data.badges_Earned.length);
                    
                   
                    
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

    const GetTotalCount2 = async () =>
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


                    var badges = Tier_2_Badges.map(x => ({
                        name: data.badges_Earned.includes(x.badgename) ? x.badgename : "",
                        image: data.badges_Earned.includes(x.badgename) ? badge_to_image[x.badgename] : badge_placeholder_two,
                        earned: data.badges_Earned.includes(x.badgename)}));
                        
                    setTier2(badges);
                    setTier2Count(data.badges_Earned.length);


                    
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

                    var badges = Tier_3_Badges.map(x => ({
                        name: data.badges_Earned.includes(x.badgename) ? x.badgename : "",
                        image: data.badges_Earned.includes(x.badgename) ? badge_to_image[x.badgename] : badge_placeholder_three,
                        earned: data.badges_Earned.includes(x.badgename)}));
                        
                    setTier3(badges);

                    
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
                            {tier1.length > 0 &&
                            (
                                <div class="badge-container">
                                    <div class="badge">
                                        <img src={tier1[0].image}/>
                                        <p>{tier1[0].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier1[1].image}/>
                                        <p>{tier1[1].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier1[2].image}/>
                                        <p>{tier1[2].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier1[3].image}/>
                                        <p>{tier1[3].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier1[4].image}/>
                                        <p>{tier1[4].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier1[5].image}/>
                                        <p>{tier1[5].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={newbie}/>
                                        <p>New Bie</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier1[7].image}/>
                                        <p>{tier1[7].name}</p>
                                    </div>
                                    <div class="badge">
                                        {/* for alignment */}
                                    </div>
                                    <div class="badge">
                                        <img src={tier1[8].image}/>
                                        <p>{tier1[8].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier1[9].image}/>
                                        <p>{tier1[9].name}</p>
                                    </div>
                                    <div class="badge">
                                       {/* for alignment */}
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="badges-to-collect">
                            <p className="badge-header">Badges To Collect:</p>
                            
                            <div class="badge-container">
                                
                                <div class="badge">
                                    <img src={badge_to_image[Tier_1_Badges[0].badgename]} className={tier1.some(x => x.name == Tier_1_Badges[0].badgename) ? "collected" : ""}/>
                                    <p>{Tier_1_Badges[0].badgename}</p>
                                    {!tier1.some(x => x.name == Tier_1_Badges[0].badgename) &&
                                        <div className="description">{Tier_1_Badges[0].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={badge_to_image[Tier_1_Badges[1].badgename]} className={tier1.some(x => x.name == Tier_1_Badges[1].badgename) ? "collected" : ""}/>
                                    <p>{Tier_1_Badges[1].badgename}</p>
                                    {!tier1.some(x => x.name == Tier_1_Badges[1].badgename) &&
                                        <div className="description">{Tier_1_Badges[1].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={badge_to_image[Tier_1_Badges[2].badgename]} className={tier1.some(x => x.name == Tier_1_Badges[2].badgename) ? "collected" : ""}/>
                                    <p>{Tier_1_Badges[2].badgename}</p>
                                    {!tier1.some(x => x.name == Tier_1_Badges[2].badgename) &&
                                        <div className="description">{Tier_1_Badges[2].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={badge_to_image[Tier_1_Badges[3].badgename]} className={tier1.some(x => x.name == Tier_1_Badges[3].badgename) ? "collected" : ""}/>
                                    <p>{Tier_1_Badges[3].badgename}</p>
                                    {!tier1.some(x => x.name == Tier_1_Badges[3].badgename) &&
                                        <div className="description">{Tier_1_Badges[3].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={badge_to_image[Tier_1_Badges[4].badgename]} className={tier1.some(x => x.name == Tier_1_Badges[4].badgename) ? "collected" : ""}/>
                                    <p>{Tier_1_Badges[4].badgename}</p>
                                    {!tier1.some(x => x.name == Tier_1_Badges[4].badgename) &&
                                        <div className="description">{Tier_1_Badges[4].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={badge_to_image[Tier_1_Badges[5].badgename]} className={tier1.some(x => x.name == Tier_1_Badges[5].badgename) ? "collected" : ""}/>
                                    <p>{Tier_1_Badges[5].badgename}</p>
                                    {!tier1.some(x => x.name == Tier_1_Badges[5].badgename) &&
                                        <div className="description">{Tier_1_Badges[5].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={newbie} className= "collected" />
                                    <p>New Bie</p>
                                </div>
                                <div class="badge">
                                    <img src={badge_to_image[Tier_1_Badges[7].badgename]} className={tier1.some(x => x.name == Tier_1_Badges[7].badgename) ? "collected" : ""}/>
                                    <p>{Tier_1_Badges[7].badgename}</p>
                                    {!tier1.some(x => x.name == Tier_1_Badges[7].badgename) &&
                                        <div className="description">{Tier_1_Badges[7].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    {/* for alignment */}
                                </div>
                                <div class="badge">
                                    <img src={badge_to_image[Tier_1_Badges[8].badgename]} className={tier1.some(x => x.name == Tier_1_Badges[8].badgename) ? "collected" : ""}/>
                                    <p>{Tier_1_Badges[8].badgename}</p>
                                    {!tier1.some(x => x.name == Tier_1_Badges[8].badgename) &&
                                        <div className="description">{Tier_1_Badges[8].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={badge_to_image[Tier_1_Badges[9].badgename]} className={tier1.some(x => x.name == Tier_1_Badges[9].badgename) ? "collected" : ""}/>
                                    <p>{Tier_1_Badges[9].badgename}</p>
                                    {!tier1.some(x => x.name == Tier_1_Badges[9].badgename) &&
                                        <div className="description">{Tier_1_Badges[9].description}</div>
                                    }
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
                            {tier2.length > 0 &&
                            (
                                <div class="badge-container">
                                    <div class="badge">
                                        <img src={tier2[0].image}/>
                                        <p>{tier2[0].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier2[1].image}/>
                                        <p>{tier2[1].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier2[2].image}/>
                                        <p>{tier2[2].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier2[3].image}/>
                                        <p>{tier2[3].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier2[4].image}/>
                                        <p>{tier2[4].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier2[5].image}/>
                                        <p>{tier2[5].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier2[6].image}/>
                                        <p>{tier2[6].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier2[7].image}/>
                                        <p>{tier2[7].name}</p>
                                    </div>
                                    <div class="badge">
                                        {/* for alignment */}
                                    </div>
                                    <div class="badge">
                                        <img src={tier2[8].image}/>
                                        <p>{tier2[8].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier2[9].image}/>
                                        <p>{tier2[9].name}</p>
                                    </div>
                                    <div class="badge">
                                       {/* for alignment */}
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="badges-to-collect">
                            <p className="badge-header">Badges To Collect:</p>
                            <div class="badge-container">
                                <div class="badge">
                                    <img src={tier1Count < 9 ?  locked_two : badge_to_image[Tier_2_Badges[0].badgename]  } className={tier2.some(x => x.name == Tier_2_Badges[0].badgename) ? "collected" : ""}/>
                                    <p>{tier1Count < 9 ? "" : Tier_2_Badges[0].badgename}</p>
                                    { !tier2.some(x => x.name == Tier_2_Badges[0].badgename) &&
                                        <div className="description">{tier1Count < 9 ?  "Complete tier one to unlock!" : Tier_2_Badges[0].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={tier1Count < 9 ?  locked_two : badge_to_image[Tier_2_Badges[1].badgename]  } className={tier2.some(x => x.name == Tier_2_Badges[1].badgename) ? "collected" : ""}/>
                                    <p>{tier1Count < 9 ? "" : Tier_2_Badges[1].badgename}</p>
                                    { !tier2.some(x => x.name == Tier_2_Badges[1].badgename) &&
                                        <div className="description">{tier1Count < 9 ?  "Complete tier one to unlock!" : Tier_2_Badges[1].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={tier1Count < 9 ?  locked_two : badge_to_image[Tier_2_Badges[2].badgename]  } className={tier2.some(x => x.name == Tier_2_Badges[2].badgename) ? "collected" : ""}/>
                                    <p>{tier1Count < 9 ? "" : Tier_2_Badges[2].badgename}</p>
                                    { !tier2.some(x => x.name == Tier_2_Badges[2].badgename) &&
                                        <div className="description">{tier1Count < 9 ?  "Complete tier one to unlock!" : Tier_2_Badges[2].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={tier1Count < 9 ?  locked_two : badge_to_image[Tier_2_Badges[3].badgename]  } className={tier2.some(x => x.name == Tier_2_Badges[3].badgename) ? "collected" : ""}/>
                                    <p>{tier1Count < 9 ? "" : Tier_2_Badges[3].badgename}</p>
                                    { !tier2.some(x => x.name == Tier_2_Badges[3].badgename) &&
                                        <div className="description">{tier1Count < 9 ?  "Complete tier one to unlock!" : Tier_2_Badges[3].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={tier1Count < 9 ?  locked_two : badge_to_image[Tier_2_Badges[4].badgename]  } className={tier2.some(x => x.name == Tier_2_Badges[4].badgename) ? "collected" : ""}/>
                                    <p>{tier1Count < 9 ? "" : Tier_2_Badges[4].badgename}</p>
                                    { !tier2.some(x => x.name == Tier_2_Badges[4].badgename) &&
                                        <div className="description">{tier1Count < 9 ?  "Complete tier one to unlock!" : Tier_2_Badges[4].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={tier1Count < 9 ?  locked_two : badge_to_image[Tier_2_Badges[5].badgename]  } className={tier2.some(x => x.name == Tier_2_Badges[5].badgename) ? "collected" : ""}/>
                                    <p>{tier1Count < 9 ? "" : Tier_2_Badges[5].badgename}</p>
                                    { !tier2.some(x => x.name == Tier_2_Badges[5].badgename) &&
                                        <div className="description">{tier1Count < 9 ?  "Complete tier one to unlock!" : Tier_2_Badges[5].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={tier1Count < 9 ?  locked_two : badge_to_image[Tier_2_Badges[6].badgename]  } className={tier2.some(x => x.name == Tier_2_Badges[6].badgename) ? "collected" : ""}/>
                                    <p>{tier1Count < 9 ? "" : Tier_2_Badges[6].badgename}</p>
                                    { !tier2.some(x => x.name == Tier_2_Badges[6].badgename) &&
                                        <div className="description">{tier1Count < 9 ?  "Complete tier one to unlock!" : Tier_2_Badges[6].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={tier1Count < 9 ?  locked_two : badge_to_image[Tier_2_Badges[7].badgename]  } className={tier2.some(x => x.name == Tier_2_Badges[7].badgename) ? "collected" : ""}/>
                                    <p>{tier1Count < 9 ? "" : Tier_2_Badges[7].badgename}</p>
                                    { !tier2.some(x => x.name == Tier_2_Badges[7].badgename) &&
                                        <div className="description">{tier1Count < 9 ?  "Complete tier one to unlock!" : Tier_2_Badges[7].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    {/* for alignment */}
                                </div>
                                <div class="badge">
                                    <img src={tier1Count < 9 ?  locked_two : badge_to_image[Tier_2_Badges[8].badgename]  } className={tier2.some(x => x.name == Tier_2_Badges[8].badgename) ? "collected" : ""}/>
                                    <p>{tier1Count < 9 ? "" : Tier_2_Badges[8].badgename}</p>
                                    { !tier2.some(x => x.name == Tier_2_Badges[8].badgename) &&
                                        <div className="description">{tier1Count < 9 ?  "Complete tier one to unlock!" : Tier_2_Badges[8].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={tier1Count < 9 ?  locked_two : badge_to_image[Tier_2_Badges[9].badgename]  } className={tier2.some(x => x.name == Tier_2_Badges[9].badgename) ? "collected" : ""}/>
                                    <p>{tier1Count < 9 ? "" : Tier_2_Badges[9].badgename}</p>
                                    { !tier2.some(x => x.name == Tier_2_Badges[9].badgename) &&
                                        <div className="description">{tier1Count < 9 ?  "Complete tier one to unlock!" : Tier_2_Badges[9].description}</div>
                                    }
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
                            {tier3.length > 0 &&
                            (
                                <div class="badge-container">
                                    <div class="badge">
                                        <img src={tier3[0].image}/>
                                        <p>{tier3[0].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier3[1].image}/>
                                        <p>{tier3[1].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier3[2].image}/>
                                        <p>{tier3[2].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier3[3].image}/>
                                        <p>{tier3[3].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier3[4].image}/>
                                        <p>{tier3[4].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier3[5].image}/>
                                        <p>{tier3[5].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier3[6].image}/>
                                        <p>{tier3[6].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier3[7].image}/>
                                        <p>{tier3[7].name}</p>
                                    </div>
                                    <div class="badge">
                                        {/* for alignment */}
                                    </div>
                                    <div class="badge">
                                        <img src={tier3[8].image}/>
                                        <p>{tier3[8].name}</p>
                                    </div>
                                    <div class="badge">
                                        <img src={tier3[9].image}/>
                                        <p>{tier3[9].name}</p>
                                    </div>
                                    <div class="badge">
                                       {/* for alignment */}
                                    </div>
                                </div>
                            )}
                        </div>
                        <div className="badges-to-collect">
                            <p className="badge-header">Badges To Collect:</p>
                            <div class="badge-container">
                                <div class="badge">
                                    <img src={tier2Count < 10 ?  locked_three : badge_to_image[Tier_3_Badges[0].badgename]  } className={tier3.some(x => x.name == Tier_3_Badges[0].badgename) ? "collected" : ""}/>
                                    <p>{tier2Count < 10 ? "" : Tier_3_Badges[0].badgename}</p>
                                    { !tier3.some(x => x.name == Tier_3_Badges[0].badgename) &&
                                        <div className="description">{tier2Count < 10 ?  "Complete tier two to unlock!" : Tier_3_Badges[0].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={tier2Count < 10 ?  locked_three : badge_to_image[Tier_3_Badges[1].badgename]  } className={tier3.some(x => x.name == Tier_3_Badges[1].badgename) ? "collected" : ""}/>
                                    <p>{tier2Count < 10 ? "" : Tier_3_Badges[1].badgename}</p>
                                    { !tier3.some(x => x.name == Tier_3_Badges[1].badgename) &&
                                        <div className="description">{tier2Count < 10 ?  "Complete tier two to unlock!" : Tier_3_Badges[1].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={tier1Count < 10 ?  locked_three : badge_to_image[Tier_2_Badges[2].badgename]  } className={tier2.some(x => x.name == Tier_2_Badges[2].badgename) ? "collected" : ""}/>
                                    <p>{tier1Count < 10 ? "" : Tier_2_Badges[2].badgename}</p>
                                    { !tier2.some(x => x.name == Tier_2_Badges[2].badgename) &&
                                        <div className="description">{tier1Count < 10 ?  "Complete tier two to unlock!" : Tier_2_Badges[2].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={tier2Count < 10 ?  locked_three : badge_to_image[Tier_3_Badges[3].badgename]  } className={tier3.some(x => x.name == Tier_3_Badges[3].badgename) ? "collected" : ""}/>
                                    <p>{tier2Count < 10 ? "" : Tier_3_Badges[3].badgename}</p>
                                    { !tier2.some(x => x.name == Tier_3_Badges[3].badgename) &&
                                        <div className="description">{tier2Count < 10 ?  "Complete tier two to unlock!" : Tier_3_Badges[3].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={tier2Count < 10 ?  locked_three : badge_to_image[Tier_3_Badges[4].badgename]  } className={tier3.some(x => x.name == Tier_3_Badges[4].badgename) ? "collected" : ""}/>
                                    <p>{tier2Count < 10 ? "" : Tier_3_Badges[4].badgename}</p>
                                    { !tier3.some(x => x.name == Tier_3_Badges[4].badgename) &&
                                        <div className="description">{tier2Count < 10 ?  "Complete tier two to unlock!" : Tier_3_Badges[4].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={tier2Count < 10 ?  locked_three : badge_to_image[Tier_3_Badges[5].badgename]  } className={tier3.some(x => x.name == Tier_3_Badges[5].badgename) ? "collected" : ""}/>
                                    <p>{tier2Count < 10 ? "" : Tier_3_Badges[5].badgename}</p>
                                    { !tier3.some(x => x.name == Tier_3_Badges[5].badgename) &&
                                        <div className="description">{tier2Count < 10 ?  "Complete tier two to unlock!" : Tier_3_Badges[5].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={tier2Count < 10 ?  locked_three : badge_to_image[Tier_3_Badges[6].badgename]  } className={tier3.some(x => x.name == Tier_3_Badges[6].badgename) ? "collected" : ""}/>
                                    <p>{tier2Count < 10 ? "" : Tier_3_Badges[6].badgename}</p>
                                    { !tier3.some(x => x.name == Tier_3_Badges[6].badgename) &&
                                        <div className="description">{tier2Count < 10 ?  "Complete tier two to unlock!" : Tier_3_Badges[6].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={tier2Count < 10 ?  locked_three : badge_to_image[Tier_3_Badges[7].badgename]  } className={tier3.some(x => x.name == Tier_3_Badges[7].badgename) ? "collected" : ""}/>
                                    <p>{tier2Count < 10 ? "" : Tier_3_Badges[7].badgename}</p>
                                    { !tier3.some(x => x.name == Tier_3_Badges[7].badgename) &&
                                        <div className="description">{tier2Count < 10 ?  "Complete tier two to unlock!" : Tier_3_Badges[7].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    {/* for alignment */}
                                </div>
                                <div class="badge">
                                    <img src={tier2Count < 10 ?  locked_three : badge_to_image[Tier_3_Badges[8].badgename]  } className={tier3.some(x => x.name == Tier_3_Badges[8].badgename) ? "collected" : ""}/>
                                    <p>{tier2Count < 10 ? "" : Tier_3_Badges[8].badgename}</p>
                                    { !tier3.some(x => x.name == Tier_3_Badges[8].badgename) &&
                                        <div className="description">{tier2Count < 10 ?  "Complete tier two to unlock!" : Tier_3_Badges[8].description}</div>
                                    }
                                </div>
                                <div class="badge">
                                    <img src={tier2Count < 10 ?  locked_three : badge_to_image[Tier_3_Badges[9].badgename]  } className={tier3.some(x => x.name == Tier_3_Badges[9].badgename) ? "collected" : ""}/>
                                    <p>{tier2Count < 10 ? "" : Tier_3_Badges[9].badgename}</p>
                                    { !tier2.some(x => x.name == Tier_3_Badges[9].badgename) &&
                                        <div className="description">{tier2Count < 10 ?  "Complete tier two to unlock!" : Tier_3_Badges[9].description}</div>
                                    }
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