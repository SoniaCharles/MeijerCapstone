import './Fresh-Results.css';
import { Link } from 'react-router-dom';
import React from 'react';
import ResultsPage from './components/ResultsPage';

function FreshSnacks() {
    return (
        <div>
            <div class="page-nav">
                <Link to="/" class="page-nav-link">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <Link to="/Fresh" class="page-nav-link">
                    <p>Fresh</p>
                </Link>
                <p> | </p>
                <p>Snacks</p>
            </div>
            <h1>Shop Fresh Snack Products</h1>
            <ResultsPage brand="Fresh From Meijer" category="Snacks" sort="normal" />
        </div>
    );
}
  
export default FreshSnacks;