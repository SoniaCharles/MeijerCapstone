import React from 'react';
import BrandTemplate from './BrandTemplate';
import banner from './assets/frederiks_banner.jpg';
import deli from './assets/frederiks-deli-icon.png';
import bakery from './assets/frederiks-bakery-icon.png';
import pantry from './assets/frederiks-pantry-icon.png';
import frozen from './assets/frederiks-frozen-icon.png';
import meat from './assets/frederiks-meat-icon.png';
import seafood from './assets/frederiks-seafood-icon.png';
import beverage from './assets/frederiks-beverage-icon.jpg'
import dairy from './assets/frederiks-dairy-icon.jpg'
import candy from './assets/frederiks-candy-icon.png'
import guarantee from './assets/frederiks_guarantee.jpg'


function Frederiks() {
    const categories = [
        { name: 'Deli', link: '/Frederiks-Deli', image: deli },
        { name: 'Bakery', link: '/Frederiks-Bakery', image: bakery },
        { name: 'Pantry', link: '/Frederiks-Pantry', image: pantry },
        { name: 'Frozen', link: '/Frederiks-Frozen', image: frozen },
        { name: 'Meat', link: '/Frederiks-Meat', image: meat },
        { name: 'Seafood', link: '/Frederiks-Seafood', image: seafood },
        { name: 'Beverage', link: '/Frederiks-Beverage', image: beverage },
        { name: 'Dairy', link: '/Frederiks-Dairy', image: dairy },
        { name: 'Candy', link: '/Frederiks-Candy', image: candy },
    ];

    return (
        <BrandTemplate
            brandName="Frederik's"
            bannerImage={banner}
            bannerGuarantee={guarantee}
            brandDescription="Frederik's innovation inspires our best recipes, combining the finest ingredients with authentic flavors."
            brandInfoBgColor="#000000"
            brandTextBgColor="#8c7434"
            shopCategories={categories}
            resultsBrand="Frederiks By Meijer"
            showArrows={true}
        />
    );
}

export default Frederiks;
