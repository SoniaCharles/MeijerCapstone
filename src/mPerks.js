import './mPerks.css'
import { Link } from 'react-router-dom';
import bronze_star from "./assets/bronze-star.svg";
import hundred_badge from "./assets/100badge.png"
import pcc_badge from "./assets/pcc-badge.png"
import holiday_badge from "./assets/holiday-badge.png"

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
                    <img src={hundred_badge} className="badge" />
                    <img src={pcc_badge} className="badge" />
                    <img src={holiday_badge} className="badge" />
                </div>
                {/* <div className="badges-to-collect">
                    <p className="badge-header">Badges To Collect:</p>
                </div> */}
            </div>
        </div>
    );
}

export default MPerks;