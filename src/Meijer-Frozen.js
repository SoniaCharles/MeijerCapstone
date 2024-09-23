import './Meijer-Results.css';
import { Link } from 'react-router-dom';
import React from 'react';

function MeijerFrozen() {
    return (
        <div>
            <div class="page-nav">
                <Link to="/" class="page-nav-link">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <Link to="/MeijerBrand" class="page-nav-link">
                    <p>Meijer Brand</p>
                </Link>
                <p> | </p>
                <p>Frozen</p>
            </div>
            <h1>Shop Meijer Frozen Products</h1>
        </div>
    );
}
  
export default MeijerFrozen;