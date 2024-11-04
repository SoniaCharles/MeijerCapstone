import React from 'react';
import { Link } from 'react-router-dom';
import ResultsPage from './components/ResultsPage';
import './BrandTemplate.css'; // Common CSS for all brands

function BrandTemplate({
    brandName,
    bannerImage,
    bannerGuarantee,
    brandDescription,
    shopCategories,
    resultsBrand,
    navLink,
    brandInfoBgColor, 
    brandTextBgColor,
    showArrows
}) {
    // Scroll function to control the carousel
    const scrollCategories = (offset) => {
        const carousel = document.getElementById('carousel-items');
        carousel.scrollLeft += offset;
    };

    return (
        <div className="brand-page">
            <div className="page-nav">
                <Link to="/">Meijer</Link>
                <span> | </span>
                <span>{brandName}</span>
            </div>
            
            <div className="brand-banner">
                <img src={bannerImage} alt={`${brandName} banner`} className="image-placeholder" />
            </div>

            {/* Information Section */}
            <div className="brand-info" style={{ backgroundColor: brandInfoBgColor }}>
                <div className="brand-text" style={{ color: brandTextBgColor }}>
                    <p>{brandDescription}</p>
                </div>
                <div>
                    <img src={bannerGuarantee} alt={`${brandName} guarantee`} />
                </div>
            </div>

            <p className="shop-category-title">Shop By Category</p>
            <div className="carousel">
                {showArrows && (
                    <button className="scroll-button" onClick={() => scrollCategories(-150)}>&lt;</button>
                )}
                <div className="category-carousel" id="carousel-items">
                    {shopCategories.map((category, index) => (
                        <div key={index} className="category-item">
                            <Link to={category.link} className="category-link">
                                <img src={category.image} alt={category.name} className="category-icon" />
                                <p>{category.name}</p>
                            </Link>
                        </div>
                    ))}
                </div>
                {showArrows && (
                    <button className="scroll-button" onClick={() => scrollCategories(150)}>&gt;</button>
                )}
            </div>

            <div className="results-page">
                <ResultsPage brand={resultsBrand} />
            </div>
        </div>
    );
}

export default BrandTemplate;
