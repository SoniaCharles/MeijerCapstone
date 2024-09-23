import React from 'react';  
import './MeijerBrand.css';
import { Link } from 'react-router-dom';
import image_placeholder from "./assets/meijer-image-placeholder.svg";
import pantry from "./assets/meijer-pantry-icon.png";
<<<<<<< HEAD
import dairy from "./assets/meijer-dairy-icon.jpg"
import snacks from "./assets/meijer-snacks-icon.jpg"
import frozen from "./assets/meijer-frozen-icon.jpg"
import beverages from "./assets/meijer-beverage-icon.png"
=======
import dairy from "./assets/meijer-dairy-icon.jpg";
import snacks from "./assets/meijer-snacks-icon.jpg";
import frozen from "./assets/meijer-frozen-icon.jpg";
import beverages from "./assets/meijer-beverage-icon.png";
>>>>>>> main

function MeijerBrand() {
    return (
        <div class="page">
<<<<<<< HEAD
        <div class="page-nav">
=======
            <div class="page-nav">
>>>>>>> main
                <Link to="/">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <p>Meijer Brand</p>
            </div>
            <div class="meijer-banner">
                <div>
                    <img src={image_placeholder} class="image-placeholder" alt="placeholder"/>
                </div>
                <div>
                    <h2 class="meijer-title">meijer brand</h2>
                    <p class="meijer-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vel scelerisque ante.</p>
                </div>
            </div>
            <div class="meijer-info">
                <div>
                    <p class="meijer-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vel scelerisque ante. Aliquam vitae quam id magna pulvinar congue eu ac turpis. Suspendisse congue at est nec ornare. Fusce volutpat gravida felis, fringilla scelerisque mauris. Maecenas laoreet libero urna, quis tristique enim vulputate ac.</p>
                </div>
                <div>
                    <img src={image_placeholder} class="image-placeholder" alt="placeholder"/>
                </div>
            </div>
            <p class="shop">Shop By Category</p>
            <div class="meijer-all-categories">
                <div class="meijer-category">
<<<<<<< HEAD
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
=======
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
>>>>>>> main
                </div>
            </div>
        </div>
    );
}

export default MeijerBrand;
