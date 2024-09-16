import './PurpleCow.css';
import './PurpleCowTubResults';
import { Link } from 'react-router-dom';
import tubs from './assets/purplecow-tub.png'
import cup from './assets/purplecow-cup.png'
import bars from './assets/purplecow-bars.png'
import cones from './assets/purplecow-cones.png'
import limited_edition from './assets/purplecow-limited-edition.png'

function PurpleCow() {
    return ( 
        <div className="purple-cow-container">
            <div className="purple-cow-redirect">
                <p>
                    <a href="/">Meijer</a> | Purple Cow
                </p>
            </div>
            <div className="purple-cow-header">
                <h1>Purple Cow</h1>
                <p>The phrase "purple cow" refers to something remarkable, amazing, unique, stand-out, eye-catching, or unusual. That's how you'll feel after trying our ice cream.</p>
            </div>
            <br></br>
            <div className="purple-cow-info">
                <h2>Delightfully good ice cream</h2>
                <p>Over 60 years and 40 flavors, Purple Cow continues to serve up smiles one delightful scoop after another.</p>
            </div>

            <div className="shop-category-section">
                <h2>Shop by Category</h2>
                <div className="category-container">
                    <div className="category-item">
                        <img src={tubs}  alt="Tubs" />
                        <p>
                            <Link to="/PurpleCowTubResults" class="link">
                                Tubs
                            </Link>
                        </p>
                    </div>
                    <div className="category-item">
                        <img src={cup} alt="Cups" />
                        <p>Cups</p>
                    </div>
                    <div className="category-item">
                        <img src={bars} alt="Sandwiches, Bars, & Ice Pops" />
                        <p>Sandwiches, Bars, & Ice Pops</p>
                    </div>
                    <div className="category-item">
                        <img src={cones} alt="Cones" />
                        <p>Cones</p>
                    </div>
                    <div className="category-item">
                        <img src={limited_edition} alt="Limited Edition Flavors" />
                        <p>Limited Edition Flavors</p>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default PurpleCow;
