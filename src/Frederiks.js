import './Frederiks.css';
import { Link } from 'react-router-dom';
import image_placeholder from "./assets/frederiks-image-placeholder.svg";

function Frederiks() {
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
            <div class="all-categories">
                <div class="category">
                    <p>deli</p>
                </div>
                <div class="category">
                    <p>bakery</p>
                </div>
                <div class="category">
                    <p>pantry</p>
                </div>
                <div class="category">
                    <p>frozen</p>
                </div>
                <div class="category">
                    <p>meat</p>
                </div>
                <div class="category">
                    <p>seafood</p>
                </div>
            </div>
        </div>
    );
}
  
export default Frederiks;