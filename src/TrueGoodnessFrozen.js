import './TrueGoodness.css'
import { Link } from 'react-router-dom';
import React from 'react';
import ResultsPage from './components/ResultsPage';

function TrueGoodnessFrozen() {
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
                <p>Frozen</p>
            </div>
            <h1>Results for True Goodness Frozen</h1>
            <ResultsPage brand="True Goodness" category="Frozen" />
        </div>
    ); 
}

export default TrueGoodnessFrozen; 