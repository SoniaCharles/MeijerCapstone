// src/Components/SearchResults.js

import React from 'react';
import { useLocation } from 'react-router-dom';
import ResultsList from './ResultsList'; // Import your ProductList component

const SearchResults = () => {
    const location = useLocation();
    const { data } = location.state ||  {} ; // Get results from navigation state
    
    console.log("Search Results Data:", data);

    let products = [];
    if (typeof data ==  "object")
        {
            products = products.data;
        }

    console.log("products : ", products);
    return (
        <div>
            <h1>Search Results</h1>
            {data && data.length > 0 ? (
                <ResultsList products={data} />
            ) : (
                <p>No results found.</p>
            )}
        </div>
    );
};

export default SearchResults;
