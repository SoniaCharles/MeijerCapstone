import './PurpleCow.css'
import { Link } from 'react-router-dom';
import React from 'react';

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
        </div>
    ); 
}

export default PurpleCowCupResults; 