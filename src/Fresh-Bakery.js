import './Fresh-Results.css';
import { Link } from 'react-router-dom';
import React from 'react';

function FreshBakery() {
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
                <p>Bakery</p>
            </div>
            <h1>Shop Fresh Bakery Products</h1>
        </div>
    );
}
  
export default FreshBakery;