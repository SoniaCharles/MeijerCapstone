import React from 'react'; 
import './Frederiks.css';
import { Link } from 'react-router-dom';
import image_placeholder from "./assets/frederiks-image-placeholder.svg";
import deli from "./assets/frederiks-deli-icon.png";
import bakery from "./assets/frederiks-bakery-icon.png";
import pantry from "./assets/frederiks-pantry-icon.png";
import frozen from "./assets/frederiks-frozen-icon.png";
import meat from "./assets/frederiks-meat-icon.png";
import seafood from "./assets/frederiks-seafood-icon.png";
import dairy from "./assets/frederiks-dairy-icon.jpg";
import beverage from "./assets/frederiks-beverage-icon.jpg";
import candy from "./assets/frederiks-candy-icon.png";
import guarantee from "./assets/frederiks_guarantee.jpg"
import banner from "./assets/frederiks_banner.jpg"
import ResultsPage from './components/ResultsPage';

function Frederiks() {
    // Scroll function to control the carousel
    const scrollCategories = (offset) => {
        const carousel = document.getElementById('carousel-items');
        carousel.scrollLeft += offset;
    };

    return (
        <div class="page">
            <div class="page-nav">
                <Link to="/">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <p>Frederik's</p>
            </div>
            <div className="frederiks-banner"> {/* Change class to className */}
                <div>
                    <img src={banner} className="image-placeholder" alt="frederiks banner" /> {/* Change class to className */}
                </div>
                <div>
                    <h2 class="frederiks-text">Enjoy a taste of Italy at home</h2>
                    <p class="frederiks-text">Turn Italian night into an elevated dining experience with Frederik's by Meijer.</p>
                </div>
            </div>
            <div className="frederiks-info"> {/* Change class to className */}
                <div>
                    <p className="frederiks-text">
                        Frederik’s by Meijer® reflects the high standards and unique vision 
                        of its namesake, Fred Meijer. Fred saw greatness in what was real.
                        He approached life with passion and a zest for innovation. His innovative spirit 
                        inspires our best recipes, combining the finest ingredients with authentic and appealing flavors to help you 
                        create your own memorable dining moments.
                    </p>
                </div>
                <div>
                    <img src={guarantee} alt="description" /> {/* Change class to className */}
                </div>
            </div>
            <p class="shop">Shop By Category</p>
            <div class="carousel">
                <button class="scroll" onClick={() => scrollCategories(-150)}>&lt;</button>
                <div class="all-categories" id="carousel-items">
                    <div class="category">
                    <Link to="/Frederiks-Deli" class="frederiks-link">
                        <img src={deli} alt="deli icon" class="frederiks-icon" />
                        <p>Deli</p>
                    </Link>
                    </div>
                    <div class="category">
                    <Link to="/Frederiks-Bakery" class="frederiks-link">
                        <img src={bakery} alt="bakery icon" class="frederiks-icon" />
                        <p>Bakery</p>
                    </Link>
                    </div>
                    <div class="category">
                    <Link to="/Frederiks-Pantry" class="frederiks-link">
                        <img src={pantry} alt="pantry icon" class="frederiks-icon" />
                        <p>Pantry</p>
                    </Link>
                    </div>
                    <div class="category">
                    <Link to="/Frederiks-Frozen" class="frederiks-link">
                        <img src={frozen} alt="frozen icon" class="frederiks-icon" />
                        <p>Frozen</p>
                    </Link>
                    </div>
                    <div class="category">
                    <Link to="/Frederiks-Meat" class="frederiks-link">
                        <img src={meat} alt="meat icon" class="frederiks-icon" />
                        <p>Meat</p>
                    </Link>
                    </div>
                    <div class="category">
                    <Link to="/Frederiks-Seafood" class="frederiks-link">
                        <img src={seafood} alt="seafood icon" class="frederiks-icon" />
                        <p>Seafood</p>
                    </Link>
                    </div>
                    <div class="category">
                    <Link to="/Frederiks-Dairy" class="frederiks-link">
                        <img src={dairy} alt="dairy icon" class="frederiks-icon" />
                        <p>Dairy</p>
                    </Link>
                    </div>
                    <div class="category">
                    <Link to="/Frederiks-Beverage" class="frederiks-link">
                        <img src={beverage} alt="beverages icon" class="frederiks-icon" />
                        <p>Beverages</p>
                    </Link>
                    </div>
                    <div class="category">
                    <Link to="/Frederiks-Candy" class="frederiks-link">
                        <img src={candy} alt="candy icon" class="frederiks-icon" />
                        <p>Candy</p>
                    </Link>
                    </div>
                </div>
                <button class="scroll" onClick={() => scrollCategories(150)}>&gt;</button>
            </div>
            <div>
                <ResultsPage brand="Frederiks By Meijer"/>
            </div>
        </div>
    );
}
  
export default Frederiks;