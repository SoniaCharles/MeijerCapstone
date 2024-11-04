import React from 'react';
import BrandTemplate from './BrandTemplate';
import banner from './assets/fresh_banner.jpg';
import deli from './assets/fresh-deli-icon.jpg';
import bakery from './assets/fresh-bakery-icon.jpg';
import snacks from './assets/fresh-snack-icon.jpg';
import produce from './assets/fresh-produce-icon.jpg';
import meat from './assets/fresh-meat-icon.jpg';
import guarantee from './assets/fresh-guarantee.jpg'

function Fresh() {
    const categories = [
        { name: 'Deli', link: '/Fresh-Deli', image: deli },
        { name: 'Bakery', link: '/Fresh-Bakery', image: bakery },
        { name: 'Snacks', link: '/Fresh-Snacks', image: snacks },
        { name: 'Produce', link: '/Fresh-Produce', image: produce },
        { name: 'Meat', link: '/Fresh-Meat', image: meat },
    ];

    return (
        <BrandTemplate
            brandName="Fresh"
            bannerImage={banner}
            bannerGuarantee={guarantee}
            brandDescription="Local produce, baked goods, meat and seafood that’s been hand-picked, hand-crafted and hand-cut."
            brandInfoBgColor="#00973a"
            brandTextBgColor="#ffffff"
            shopCategories={categories}
            resultsBrand="Fresh From Meijer"
            showArrows={false}
        />
    );
}

export default Fresh;
