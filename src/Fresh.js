import './Fresh.css';
import { Link } from 'react-router-dom';
import image_placeholder from "./assets/fresh-image-placeholder.svg";
import deli from "./assets/fresh-deli-icon.jpg";
import bakery from "./assets/fresh-bakery-icon.jpg";
import snack from "./assets/fresh-snack-icon.jpg";
import produce from "./assets/fresh-produce-icon.jpg";
import meat from "./assets/fresh-meat-icon.jpg";

function Fresh() {    
    return (
        <div class="page">
            <div class="page-nav">
                <Link to="/" class="page-nav-link">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <p>Fresh</p>
            </div>
            <div class="fresh-banner">
                <div>
                    <img src={image_placeholder} class="image-placeholder" alt="placeolder"/>
                </div>
                <div>
                    {/* <h2 class="frederiks-title">Fresh by Meijer</h2>
                    <p class="frederiks-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vel scelerisque ante.</p> */}
                </div>
            </div>
            <div class="fresh-info">
                <div>
                    <p class="fresh-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vel scelerisque ante. Aliquam vitae quam id magna pulvinar congue eu ac turpis. Suspendisse congue at est nec ornare. Fusce volutpat gravida felis, fringilla scelerisque mauris. Maecenas laoreet libero urna, quis tristique enim vulputate ac.</p>
                </div>
                <div>
                    <img src={image_placeholder} class="image-placeholder" alt="placeolder"/>
                </div>
            </div>
            <p class="shop">Shop By Category</p>
                <div class="fresh-all-categories">
                        <div class="fresh-category">
                        <Link to="/Fresh-Deli" class="fresh-link">
                            <img src={deli} alt="deli icon" class="fresh-icon"/>
                            <p>Deli</p>
                        </Link>
                        </div>
                    <div class="fresh-category">
                        <Link to="/Fresh-Bakery" class="fresh-link">
                            <img src={bakery} alt="bakery icon" class="fresh-icon" />
                            <p>Bakery</p> 
                        </Link>
                    </div>
                    <div class="fresh-category">
                        <Link to="/Fresh-Snacks" class="fresh-link">
                            <img src={snack} alt="snack icon" class="fresh-icon" />
                            <p>Snacks</p>
                        </Link>
                    </div>
                    <div class="fresh-category">
                        <Link to="/Fresh-Produce" class="fresh-link">
                            <img src={produce} alt="produce icon" class="fresh-icon" />
                            <p>Produce</p>
                        </Link>
                    </div>
                    <div class="fresh-category">
                        <Link to="/Fresh-Meat" class="fresh-link">
                            <img src={meat} alt="meat icon" class="fresh-icon" />
                            <p>Meat</p>
                        </Link>
                    </div>
                </div>
        </div>
    );
}
  
export default Fresh;