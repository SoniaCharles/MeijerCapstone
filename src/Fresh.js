import React from 'react'; // Add this line
import './Fresh.css';
import { Link } from 'react-router-dom';
import image_placeholder from "./assets/fresh-image-placeholder.svg";
import deli from "./assets/fresh-deli-icon.jpg";
import bakery from "./assets/fresh-bakery-icon.jpg";
import snack from "./assets/fresh-snack-icon.jpg";
import produce from "./assets/fresh-produce-icon.jpg";
import meat from "./assets/fresh-meat-icon.jpg";
import ResultsPage from './components/ResultsPage';

function Fresh() {    
    return (
        <div className="page"> {/* Change class to className */}
            <div className="page-nav"> {/* Change class to className */}
                <Link to="/" className="page-nav-link"> {/* Change class to className */}
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <p>Fresh</p>
            </div>
            <div className="fresh-banner"> {/* Change class to className */}
                <div>
                    <img src={image_placeholder} className="image-placeholder" alt="placeholder" /> {/* Change class to className */}
                </div>
                <div>
                    {/* <h2 className="frederiks-title">Fresh by Meijer</h2>
                    <p className="frederiks-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vel scelerisque ante.</p> */}
                </div>
            </div>
            <div className="fresh-info"> {/* Change class to className */}
                <div>
                    <p className="fresh-text">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vel scelerisque ante. Aliquam vitae quam id magna pulvinar congue eu ac turpis. Suspendisse congue at est nec ornare. Fusce volutpat gravida felis, fringilla scelerisque mauris. Maecenas laoreet libero urna, quis tristique enim vulputate ac.</p>
                </div>
                <div>
                    <img src={image_placeholder} className="image-placeholder" alt="placeholder" /> {/* Change class to className */}
                </div>
            </div>
            <p className="shop">Shop By Category</p> {/* Change class to className */}
            <div className="fresh-all-categories"> {/* Change class to className */}
                <div className="fresh-category"> {/* Change class to className */}
                    <Link to="/Fresh-Deli" className="fresh-link"> {/* Change class to className */}
                        <img src={deli} alt="deli icon" className="fresh-icon" /> {/* Change class to className */}
                        <p>Deli</p>
                    </Link>
                </div>
                <div className="fresh-category"> {/* Change class to className */}
                    <Link to="/Fresh-Bakery" className="fresh-link"> {/* Change class to className */}
                        <img src={bakery} alt="bakery icon" className="fresh-icon" /> {/* Change class to className */}
                        <p>Bakery</p> 
                    </Link>
                </div>
                <div className="fresh-category"> {/* Change class to className */}
                    <Link to="/Fresh-Snacks" className="fresh-link"> {/* Change class to className */}
                        <img src={snack} alt="snack icon" className="fresh-icon" /> {/* Change class to className */}
                        <p>Snacks</p>
                    </Link>
                </div>
                <div className="fresh-category"> {/* Change class to className */}
                    <Link to="/Fresh-Produce" className="fresh-link"> {/* Change class to className */}
                        <img src={produce} alt="produce icon" className="fresh-icon" /> {/* Change class to className */}
                        <p>Produce</p>
                    </Link>
                </div>
                <div className="fresh-category"> {/* Change class to className */}
                    <Link to="/Fresh-Meat" className="fresh-link"> {/* Change class to className */}
                        <img src={meat} alt="meat icon" className="fresh-icon" /> {/* Change class to className */}
                        <p>Meat</p>
                    </Link>
                </div>
            </div>
            <div>
                <ResultsPage brand="Fresh From Meijer"/>
            </div>
        </div>
    );
}
  
export default Fresh;
