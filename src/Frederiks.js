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

function Frederiks() {
    // Scroll function to control the carousel
    const scrollCategories = (offset) => {
        const carousel = document.getElementById('carousel-items');
        carousel.scrollLeft += offset;
    };

    return (
        <div>
            <div class="page-nav">
                <Link to="/">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <p>Frederik's</p>
            </div>
            <div class="frederiks-banner">
                <div>
                    <img src={image_placeholder} class="image-placeholder" alt="placeolder"/>
                </div>
                <div>
                    <h2 class="frederiks-title">Frederik's by Meijer</h2>
                    <p class="frederiks-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vel scelerisque ante.</p>
                </div>
            </div>
            <div class="frederiks-info">
                <div>
                    <p class="frederiks-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vel scelerisque ante. Aliquam vitae quam id magna pulvinar congue eu ac turpis. Suspendisse congue at est nec ornare. Fusce volutpat gravida felis, fringilla scelerisque mauris. Maecenas laoreet libero urna, quis tristique enim vulputate ac.</p>
                </div>
                <div>
                    <img src={image_placeholder} class="image-placeholder" alt="placeolder"/>
                </div>
            </div>
            <p class="shop">Shop By Category</p>
            <div class="carousel">
                <button class="scroll" onClick={() => scrollCategories(-150)}>&lt;</button>
                <div class="all-categories" id="carousel-items">
                    <div class="category">
                    <Link to="/Fresh-Deli" class="fresh-link">
                        <img src={deli} alt="deli icon" class="frederiks-icon" />
                        <p>deli</p>
                    </Link>
                    </div>
                    <div class="category">
                    <Link to="/Fresh-Deli" class="fresh-link">
                        <img src={bakery} alt="bakery icon" class="frederiks-icon" />
                        <p>bakery</p>
                    </Link>
                    </div>
                    <div class="category">
                    <Link to="/Fresh-Deli" class="fresh-link">
                        <img src={pantry} alt="pantry icon" class="frederiks-icon" />
                        <p>pantry</p>
                    </Link>
                    </div>
                    <div class="category">
                    <Link to="/Fresh-Deli" class="fresh-link">
                        <img src={frozen} alt="frozen icon" class="frederiks-icon" />
                        <p>frozen</p>
                    </Link>
                    </div>
                    <div class="category">
                    <Link to="/Fresh-Deli" class="fresh-link">
                        <img src={meat} alt="meat icon" class="frederiks-icon" />
                        <p>meat</p>
                    </Link>
                    </div>
                    <div class="category">
                    <Link to="/Fresh-Deli" class="fresh-link">
                        <img src={seafood} alt="seafood icon" class="frederiks-icon" />
                        <p>seafood</p>
                    </Link>
                    </div>
                    <div class="category">
                    <Link to="/Fresh-Deli" class="fresh-link">
                        <img src={dairy} alt="dairy icon" class="frederiks-icon" />
                        <p>dairy</p>
                    </Link>
                    </div>
                    <div class="category">
                    <Link to="/Fresh-Deli" class="fresh-link">
                        <img src={beverage} alt="beverages icon" class="frederiks-icon" />
                        <p>beverages</p>
                    </Link>
                    </div>
                    <div class="category">
                    <Link to="/Fresh-Deli" class="fresh-link">
                        <img src={candy} alt="candy icon" class="frederiks-icon" />
                        <p>candy</p>
                    </Link>
                    </div>
                </div>
                <button class="scroll" onClick={() => scrollCategories(150)}>&gt;</button>
            </div>
        </div>
    );
}
  
export default Frederiks;