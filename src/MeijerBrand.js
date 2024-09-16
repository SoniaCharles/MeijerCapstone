import './MeijerBrand.css';
import { Link } from 'react-router-dom';
import image_placeholder from "./assets/meijer-image-placeholder.svg";

function MeijerBrand() {
    return (
        <div>
        <div class="page-nav">
                <Link to="/">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <p>Meijer Brand</p>
            </div>
            <div class="meijer-banner">
                <div>
                    <img src={image_placeholder} class="image-placeholder" alt="placeolder"/>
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
                    <img src={image_placeholder} class="image-placeholder" alt="placeolder"/>
                </div>
            </div>
            <p class="shop">Shop By Category</p>
            <div class="meijer-all-categories">
                <div class="meijer-category">
                    <p>pantry</p>
                </div>
                <div class="meijer-category">
                    <p>dairy</p>
                </div>
                <div class="meijer-category">
                    <p>snacks</p>
                </div>
                <div class="meijer-category">
                    <p>frozen</p>
                </div>
                <div class="meijer-category">
                    <p>beverages</p>
                </div>
            </div>
        </div>
    );
}
  
export default MeijerBrand;