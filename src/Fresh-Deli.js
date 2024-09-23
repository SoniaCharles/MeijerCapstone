import './Fresh-Results.css';
import { Link } from 'react-router-dom';
import React from 'react';

function FreshDeli() {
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
                <p>Deli</p>
            </div>
            <h1>Shop Fresh Deli Products</h1>
        </div>
    );
}
  
export default FreshDeli;