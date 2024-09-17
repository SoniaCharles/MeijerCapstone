import './Fresh.css';
import { Link } from 'react-router-dom';
import image_placeholder from "./assets/fresh-image-placeholder.svg";

function Fresh() {
    return (
        <div>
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
                    <Link to="/Fresh-Deli" class="link">
                        <p>deli</p>
                    </Link>
                    </div>
                <div class="fresh-category">
                    <Link to="/Fresh-Bakery" class="link">
                        <p>bakery</p>
                    </Link>
                </div>
                <div class="fresh-category">
                    <Link to="/Fresh-Snacks" class="link">
                        <p>snacks</p>
                    </Link>
                </div>
                <div class="fresh-category">
                    <Link to="/Fresh-Produce" class="link">
                    <p>produce</p>
                    </Link>
                </div>
                <div class="fresh-category">
                    <Link to="/Fresh-Meat" class="link">
                        <p>meat</p>
                    </Link>
                </div>
            </div>
        </div>
    );
}
  
export default Fresh;