import './mPerks.css'
import { Link } from 'react-router-dom';
import bronze_star from "./assets/bronze-star.svg";
import badge_placeholder from "./assets/badge-placeholder-one.png"
import pc_champ from "./assets/badge-pc-champ.png"
import fresh_champ from "./assets/badge-fresh-champ.png"
import freds_champ from "./assets/badge-freds-champ.png"
import tg_champ from "./assets/badge-tg-champ.png"
import century from "./assets/badge-century.png"
import donation_champ from "./assets/badge-donation-champ.png"
import smart_saver from "./assets/badge-smart-saver.png"
import filter_explorer from "./assets/badge-filter-explorer.png"
import first_timer from "./assets/badge-first-timer.png"
import welcome_back from "./assets/badge-welcome-back.png"

import React from 'react'

function MPerks() {
    return (
        <div>
            <div className="mperks-about-banner">
                <h2 className="mperks-about-title">Meijer is commited to making an impact across local communities.</h2>
                <p className="mperks-about-info">Through a points system, mPerks users can keep a shopping streak or earn badges for specific milestones and increase their point total. Different levels of points recieve different promotions and rewards. </p>
                <p>All mPerks members can begin making a difference by shopping Meijer Brands first. Every third item purchased from a Meijer Brand, Meijer will match that item’s value with a donation to a local charity (based on the user’s location). </p>
                <Link to="/SimplyGive" className="simply-give-link">
                    <p className="mperks-about-link">Learn more about Meijer’s simply give program </p>
                </Link>
            </div>
            <div className="mperks-shopping">
                <div>
                    <h3 className="shopping-status">Bronze Level Shopper</h3>
                    <div className="order-history-button">
                        <p className="oh-text">View mPerks History</p>
                    </div>
                </div>
                <div className="points">
                    <img src={bronze_star} className="star-image" alt="star" />
                    <p className="point-count">578 mPerk points</p>
                </div>
            </div>
            <div className="rewards-nav">
                <p><b>Badges</b></p>
                <p>Streaks</p>
                <p>Donations</p>
            </div>
            <div className="badges">
                <div className="badges-earned">
                    <p className="badge-header">Badges Earned:</p>
                    <div class="badge-container">
                        <div class="badge">
                            <img src={badge_placeholder}/>
                        </div>
                        <div class="badge">
                            <img src={badge_placeholder}/>
                        </div>
                        <div class="badge">
                            <img src={badge_placeholder}/>
                        </div>
                        <div class="badge">
                            <img src={badge_placeholder}/>
                        </div>
                        <div class="badge">
                            <img src={badge_placeholder}/>
                        </div>
                        <div class="badge">
                            <img src={badge_placeholder}/>
                        </div>
                        <div class="badge">
                            <img src={badge_placeholder}/>
                        </div>
                        <div class="badge">
                            <img src={badge_placeholder}/>
                        </div>
                        <div class="badge">
                            {/* for alignment */}
                        </div>
                        <div class="badge">
                            <img src={badge_placeholder}/>
                        </div>
                        <div class="badge">
                            <img src={badge_placeholder}/>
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
                        </div>
                        <div class="badge">
                            <img src={fresh_champ}/>
                        </div>
                        <div class="badge">
                            <img src={freds_champ}/>
                        </div>
                        <div class="badge">
                            <img src={tg_champ}/>
                        </div>
                        <div class="badge">
                            <img src={donation_champ}/>
                        </div>
                        <div class="badge">
                            <img src={century}/>
                        </div>
                        <div class="badge">
                            <img src={filter_explorer}/>
                        </div>
                        <div class="badge">
                            <img src={smart_saver}/>
                        </div>
                        <div class="badge">
                            {/* for alignment */}
                        </div>
                        <div class="badge">
                            <img src={first_timer}/>
                        </div>
                        <div class="badge">
                            <img src={welcome_back}/>
                        </div>
                        <div class="badge">
                            {/* for alignment */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MPerks;