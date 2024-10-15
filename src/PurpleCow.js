import React from 'react'; 
import './PurpleCow.css';
import './PurpleCowTubResults';
import './PurpleCowCupResults';
import './PurpleCowBarResults';
import './PurpleCowConesResults';
import './PurpleCowLimitedResults';
import { Link } from 'react-router-dom';
import tubs from './assets/purplecow-tub.png'
import cup from './assets/purplecow-cup.png'
import bars from './assets/purplecow-bars.png'
import cones from './assets/purplecow-cones.png'
import limited_edition from './assets/purplecow-limited-edition.png'
import ResultsPage from './components/ResultsPage';

function PurpleCow() {
    return ( 
        <div className="purple-cow-container">
            <div className="purple-cow-page-nav">
                <Link to="/" className="page-nav-link">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <p>Purple Cow</p>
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
                <p className="shop">Shop By Category</p>
                <div className="pc-category-container">
                    <div className="pc-category-item">
                        <Link to="/PurpleCowTubResults" className="link">
                            <img src={tubs}  alt="Tubs" className="purple-cow-icon"/>
                            <p>Tubs</p>
                        </Link>
                    </div>
                    <div className="pc-category-item"> 
                        <Link to="/PurpleCowCupResults" class="link">
                            <img src={cup} alt="Cups" className="purple-cow-icon" />
                            <p>Cups</p>
                        </Link>  
                    </div>
                    <div className="pc-category-item">
                        <Link to="/PurpleCowBarResults" class="link">
                            <img src={bars} alt="Sandwiches, Bars, & Ice Pops" className="purple-cow-icon"/>
                            <p>Sandwiches, Bars, & Ice Pops</p>
                        </Link>
                    </div>
                    <div className="pc-category-item">
                        <Link to="/PurpleCowConesResults" class="link">
                            <img src={cones} alt="Cones" className="purple-cow-icon"/>
                            <p>Cones</p> 
                        </Link>   
                    </div>
                    <div className="pc-category-item">
                        <Link to="/PurpleCowLimitedResults" class="link">
                        <img src={limited_edition} alt="Limited Edition Flavors" className="purple-cow-icon" />
                            <p>Limited Edition Flavors</p>
                        </Link>
                    </div>

                    
                </div>
                <div>
                    <ResultsPage brand="Purple Cow"/>
                </div>

        </div>
    );
}

export default PurpleCow;
