import './PurpleCow.css'
import { Link } from 'react-router-dom';
import React from 'react';
import store from './app/store';
import { Provider } from 'react-redux';
import PurpleCowList from './components/PurpleCowList';
import ProductList from './components/ProductList';


function PurpleCowTubResults() {
    const imageGrid = {
        flex: '0 0 75%',
        maxWidth: '75%',
        paddingLeft: '12px',
        paddingRight: '12px',
        position: 'relative',
        width: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexWrap: 'wrap',
        marginLeft: '-12px',
        marginRight: '-12px',
        left: '190px'

    };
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
<<<<<<< HEAD
            <div style={imageGrid}>
                <Provider store={store}>
                    <ProductList brand="Purple Cow" category="Tubs" />
                </Provider>  
            </div>
=======
            {/* < !-- add box here -- > */}

>>>>>>> origin/main

        </div>
    );
}

export default PurpleCowTubResults; 