import './PurpleCow.css'
import { Link } from 'react-router-dom';
import React from 'react';

function PurpleCowBarResults() {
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
                <p>Sandwiches, Bars, & Pops</p>
            </div>
            <h1>Results for Purple Cow Sandwiches, Bars, & Pops</h1>
        </div>
    ); 
}

export default PurpleCowBarResults; 