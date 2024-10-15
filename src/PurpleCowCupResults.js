import './PurpleCow.css'
import { Link } from 'react-router-dom';
import React from 'react';
import ResultsPage from './components/ResultsPage';

function PurpleCowCupResults() {
    return (  
        <div>
            <div class="page-nav">
                    <Link to="/" class="page-nav-link">
                        <p>Meijer</p>
                    </Link>
                    <p> | </p>
                    <Link to="/PurpleCow" class="page-nav-link">
                        <p>Purple Cow</p>
                    </Link>
                    <p> | </p>
                    <p>Cups</p>
            </div>
            <h1>Results for Purple Cow Cups</h1>
            <ResultsPage brand="Purple Cow" category="Cups"  />
        </div>
    ); 
}

export default PurpleCowCupResults; 