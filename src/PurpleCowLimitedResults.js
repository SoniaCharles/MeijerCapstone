import './PurpleCow.css'
import { Link } from 'react-router-dom';
import React from 'react';

function PurpleCowLimitedResults() {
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
                <p>Limited Edition</p>
            </div>
            <h1>Results for Purple Cow Limited Edition Flavors</h1>
        </div>
    ); 
}

export default PurpleCowLimitedResults; 