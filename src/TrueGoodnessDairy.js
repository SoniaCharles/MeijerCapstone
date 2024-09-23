import './TrueGoodness.css'
import { Link } from 'react-router-dom';
import React from 'react';

function TrueGoodnessDairy() {
    return ( 
        <div>
             <div class="page-nav">
                <Link to="/" class="page-nav-link">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <Link to="/TrueGoodness" class="page-nav-link">
                    <p>True Goodness</p>
                </Link>
                <p> | </p>
                <p>Dairy</p>
            </div>
            <h1>Results for True Goodness Dairy</h1>
        </div>
    ); 
}

export default TrueGoodnessDairy; 