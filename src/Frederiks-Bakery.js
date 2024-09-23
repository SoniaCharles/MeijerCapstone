import './Frederiks-Results.css';
import { Link } from 'react-router-dom';
import React from 'react';

function FrederiksBakery() {
    return (
        <div>
            <div class="page-nav">
                <Link to="/" class="page-nav-link">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <Link to="/Frederiks" class="page-nav-link">
                    <p>Frederiks</p>
                </Link>
                <p> | </p>
                <p>Bakery</p>
            </div>
            <h1>Shop Frederik's Bakery Products</h1>
        </div>
    );
}
  
export default FrederiksBakery;