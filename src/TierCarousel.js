import './TierCarousel.css'
import React, { useState } from "react";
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

const TierCarousel = () => {
    // Scroll function to control the carousel
    const scrollTiers = (offset) => {
        const carousel = document.getElementById('carousel-tiers');
        carousel.scrollBy({
            left: carousel.offsetWidth * offset,
            behavior: "smooth",
        });
    };

    return(
        <div className="tier-carousel">
            <button class="scroll" onClick={() => scrollTiers(-1)}>&lt;</button>
            <div className="tier-categories" id="carousel-tiers">
                <div className="tier">
                    <h2 className="tier-heading">Tier One</h2>
                    <div className="badges-meters">
                        <TrackingPurpleCowBadges /> 
                        <TrackingFreshBadges />
                        <TrackingFrederiksBadges />
                    </div> 
                    <div className='all-badges'>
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
                </div>
                <div className="tier">
                    <h2 className="tier-heading">Tier Two</h2>
                    <div className="badges-meters">
                        <TrackingPurpleCowBadges /> 
                        <TrackingFreshBadges />
                        <TrackingFrederiksBadges />
                    </div> 
                    <div className='all-badges'>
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
                </div>
                <div className="tier">
                    <h2 className="tier-heading">Tier Three</h2>
                    <div className="badges-meters">
                        <TrackingPurpleCowBadges /> 
                        <TrackingFreshBadges />
                        <TrackingFrederiksBadges />
                    </div> 
                    <div className='all-badges'>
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
                </div>
            </div>
            <button class="scroll" onClick={() => scrollTiers(1)}>&gt;</button>
        </div>
  );
}

export default TierCarousel;