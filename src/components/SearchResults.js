import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import ResultsList from './ResultsList'; 
import './SearchResults.css';
import './ResultsPage.css'; 

const SearchResults = () => {
    const location = useLocation();
    const { data } = location.state || {};
    
    let products = [];
    if (typeof data === "object") {
        products = data.data || [];
    }

    const [sort, setSort] = useState('normal');

    // Handle sort clicks
    const handleA_ZTextClick = () => {
        setSort('alpha');
    };
    const handleZ_ATextClick = () => {
        setSort('z_a');
    };
    const handlePriceLowTextClick = () => {
        setSort('pricel_h');
    };
    const handlePriceHighTextClick = () => {
        setSort('priceh_l');
    };

    // Sort products based on the selected sort method
    useEffect(() => {
        if (sort === 'alpha') {
            products.sort((a, b) => a.productName.localeCompare(b.productName));
        } else if (sort === 'z_a') {
            products.sort((a, b) => b.productName.localeCompare(a.productName));
        } else if (sort === 'pricel_h') {
            products.sort((a, b) => a.retailPrice - b.retailPrice);
        } else if (sort === 'priceh_l') {
            products.sort((a, b) => b.retailPrice - a.retailPrice);
        }
    }, [sort, products]);

    return (
        <div className="search-results">
            <h1>Search Results</h1>
            <div className="row">
                <div className='col-md-3'>
                        <div className='product-grid-with-facets__facets'>
                            <div className='facet-list-container__header'>
                                <h2>Filters</h2>
                            </div>
                            <br />
                            <h2>shop by category</h2>
                            <p>Grocery (40)</p>
                            <br />
                            <hr />
                            <h2>sort by</h2>
                            <label>
                            <span 
                                style={{ color: 'blue', cursor: 'pointer' }} 
                                onClick={handleA_ZTextClick}
                            >
                                A - Z
                            </span>
                            <br />
                            <span 
                                style={{ color: 'blue', cursor: 'pointer' }} 
                                onClick={handleZ_ATextClick}
                            >
                                Z - A
                            </span>
                            <br />
                            <span 
                                style={{ color: 'blue', cursor: 'pointer' }} 
                                onClick={handlePriceLowTextClick}
                            >
                                Price (Low to High)
                            </span>
                            <br />
                            <span 
                                style={{ color: 'blue', cursor: 'pointer' }} 
                                onClick={handlePriceHighTextClick}
                            >
                                Price (High to Low)
                            </span>
                            </label>
                        </div>
                    </div>

                {/* Product grid section, same as ResultsPage */}
                <div className="product-grid-with-facets__product-grid col-md-9">
                    <div className="product-grid row">
                        {data && data.length > 0 ? (
                            <ResultsList products={data} />
                        ) : (
                            <p>No results found.</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SearchResults;


