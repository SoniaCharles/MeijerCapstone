import React from 'react'; 
import { Link } from 'react-router-dom';
import './TrueGoodness.css';
import dairy from './assets/truegoodness-dairy.png'
import frozen from './assets/truegoodness-frozen.png'
import pantry from './assets/truegoodness-pantry.png'
import pet from './assets/truegoodness-pet.png'
import produce from './assets/truegoodness-produce.png'
import snacks from './assets/truegoodness-snacks.png'
import logo from './assets/truegoodness_logo.png'
import ResultsPage from './components/ResultsPage';

function TrueGoodness() {
    return ( 
        <div className="true-goodness-container">
            <div className="true-goodness-redirect">
                <p>
                    <a href="/">Meijer</a> | True Goodness
                </p>
            </div>
            <div className="true-goodness-header">
                <img src={logo} alt="Logo" />
            </div>
            <br></br>
            <div className="true-goodness-info">
                <h2>honest to goodness</h2>
                <p>
                    What you see is what you get, honest to goodness. 
                    Fill up on wholesome, organic, and full-flavored foods the way nature intended.our promise
                    True Goodness by Meijer® is free from artificial flavors and preservatives, high fructose corn syrup, hydrogenated oils, and over a hundred more chemicals and additives.
                </p>
            </div>

            <div className="shop-category-section">
                <h2>Shop by Category</h2>
                <div className="category-container">
                    <div className="category-item">
                        <Link to="/TrueGoodnessDairy" class="link">
                            <img src={dairy}  alt="Dairy" />
                            <p>Dairy</p>
                        </Link>
                    </div>
                    <div className="category-item">
                        <Link to="/TrueGoodnessSnacks" class="link">
                            <img src={snacks} alt="Snacks" />
                            <p>Snacks</p>
                        </Link>
                    </div>
                    <div className="category-item">
                        <Link to="/TrueGoodnessProduce" class="link">
                            <img src={produce} alt="Produce" />
                            <p>Produce</p>
                        </Link>
                    </div>
                    <div className="category-item">
                        <Link to="/TrueGoodnessFrozen" class="link">
                            <img src={frozen} alt="Frozen" />
                            <p>Frozen</p>
                        </Link>
                    </div>
                    <div className="category-item">
                        <Link to="/TrueGoodnessPantry" class="link">
                            <img src={pantry} alt="Pantry" />
                            <p>Pantry</p>
                        </Link>
                    </div>
                    <div className="category-item">
                        <Link to="/TrueGoodnessPantry" class="link">
                            <img src={pet} alt="Pet" />
                            <p>Pet Care</p>
                        </Link>
                    </div>
                </div>
                
            </div>
            <div>
                <ResultsPage brand="True Goodness"/>
            </div>

        </div>
    );
}

export default TrueGoodness;