import React from 'react';  
import './MeijerBrand.css';
import { Link } from 'react-router-dom';
import image_placeholder from "./assets/meijer-image-placeholder.svg";
import pantry from "./assets/meijer-pantry-icon.png";
import dairy from "./assets/meijer-dairy-icon.jpg";
import snacks from "./assets/meijer-snacks-icon.jpg";
import frozen from "./assets/meijer-frozen-icon.jpg";
import beverages from "./assets/meijer-beverage-icon.png";
import banner from "./assets/meijer_banner.png"
import guarantee from "./assets/meijer_guarantee.jpg"
import ResultsPage from './components/ResultsPage';

function MeijerBrand() {
    return (
        <div class="page">
            <div class="page-nav">
                <Link to="/">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <p>Meijer Brand</p>
            </div>
            <div class="meijer-banner">
                <div>
                    <img src={banner} class="image-placeholder" alt="placeholder"/>
                </div>
                <div>
                    <h2 class="meijer-title">
                        High quality. Low prices. 
                    </h2>
                    <p class="meijer-text">
                        Feed your family for a great price. Serve up tasty chili with our high quality,
                        low price Meijer brand products
                    </p>
                </div>
            </div>
            <div class="meijer-info">
                <div>
                    <p class="meijer-text">
                        Meijer brand promises the great value you expect with a quality guarantee 
                        in every bite. Shop thousands of everyday essentials at everyday low prices.
                    </p>
                </div>
                <div>
                    <img src={guarantee} alt="placeholder"/>
                </div>
            </div>
            <p class="shop">Shop By Category</p>
            <div class="meijer-all-categories">
                <div class="meijer-category">
                    <Link to="/Meijer-Pantry" class="meijer-link">    
                        <img src={pantry} alt="pantry icon" class="meijer-icon" />
                        <p>Pantry</p>
                    </Link>
                </div>
                <div class="meijer-category">
                    <Link to="/Meijer-Dairy" class="meijer-link">
                        <img src={dairy} alt="dairy icon" class="meijer-icon" />
                        <p>Dairy</p>
                    </Link>
                </div>
                <div class="meijer-category">
                    <Link to="/Meijer-Snacks" class="meijer-link">
                        <img src={snacks} alt="snack icon" class="meijer-icon" />
                        <p>Snacks</p>
                    </Link>
                </div>
                <div class="meijer-category">
                    <Link to="/Meijer-Frozen" class="meijer-link">
                        <img src={frozen} alt="frozen icon" class="meijer-icon" />
                        <p>Frozen</p>
                    </Link>
                </div>
                <div class="meijer-category">
                    <Link to="/Meijer-Beverage" class="meijer-link">
                        <img src={beverages} alt="beverages icon" class="meijer-icon" />
                        <p>Beverages</p>
                    </Link>
                </div>
            </div>
            <div>
                <ResultsPage brand="Meijer"/>
            </div>
        </div>
    );
}

export default MeijerBrand;
