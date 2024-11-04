import React from 'react';
import BrandTemplate from './BrandTemplate';
import banner from './assets/meijer_banner.png';
import pantry from './assets/meijer-pantry-icon.png';
import dairy from './assets/meijer-dairy-icon.jpg';
import snacks from './assets/meijer-snacks-icon.jpg';
import frozen from './assets/meijer-frozen-icon.jpg';
import beverages from './assets/meijer-beverage-icon.png';
import guarantee from './assets/meijer_guarantee.jpg'

function MeijerBrand() {
    const categories = [
        { name: 'Pantry', link: '/Meijer-Pantry', image: pantry },
        { name: 'Dairy', link: '/Meijer-Dairy', image: dairy },
        { name: 'Snacks', link: '/Meijer-Snacks', image: snacks },
        { name: 'Frozen', link: '/Meijer-Frozen', image: frozen },
        { name: 'Beverages', link: '/Meijer-Beverage', image: beverages },
    ];

    return (
        <BrandTemplate
            brandName="Meijer Brand"
            bannerImage={banner}
            bannerGuarantee={guarantee}
            brandDescription="Meijer brand promises great value with a quality guarantee. Shop thousands of everyday essentials at everyday low prices."
            brandInfoBgColor="#db232d"
            brandTextBgColor="#ffffff"
            shopCategories={categories}
            resultsBrand="Meijer"
            showArrows={false}
        />
    );
}

export default MeijerBrand;
