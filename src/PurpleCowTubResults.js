import './PurpleCow.css'
import { Link } from 'react-router-dom';
import React from 'react';
import store from './app/store';
import { Provider } from 'react-redux';
import PurpleCowList from './components/PurpleCowList';
import ProductList from './components/ProductList';
import ResultsPage from './components/ResultsPage';


function PurpleCowTubResults() {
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
                <p>Tubs</p>
            </div>
            <h1>Results for Purple Cow Tubs</h1>

            <ResultsPage brand="Purple Cow" category="Tubs" />
            
          
            
            {/* < !-- add box here -- > */}


        </div>
    );
}

export default PurpleCowTubResults; 