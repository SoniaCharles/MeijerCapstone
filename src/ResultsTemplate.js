import React from 'react';
import { Link } from 'react-router-dom';
import ResultsPage from './components/ResultsPage'; // Retaining this for product loading
import './ResultsTemplate.css'; // Common CSS for all results pages

function ResultsTemplate({ displayBrand, displayCategory, pageTitle, resultsBrand, resultsCategory }) {
    return (
        <div className="results-page-container">
            {/* Page Navigation */}
            <div className="page-nav">
                <Link to="/" className="page-nav-link">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <Link to={`/${displayBrand}`} className="page-nav-link">
                    <p>{displayBrand}</p>
                </Link>
                <p> | </p>
                <p>{displayCategory}</p>
            </div>

            {/* Page Title */}
            <h1 className="results-title">{pageTitle}</h1>

            {/* Rendering the ResultsPage component */}
            <ResultsPage brand={resultsBrand} category={resultsCategory} />
        </div>
    );
}

export default ResultsTemplate;
