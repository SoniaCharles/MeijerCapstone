import React from 'react';
import BrandTemplate from './BrandTemplate';
import banner from './assets/purple_cow_banner.jpg';
import tubs from './assets/purplecow-tub.png';
import cup from './assets/purplecow-cup.png';
import bars from './assets/purplecow-bars.png';
import cones from './assets/purplecow-cones.png';
import limited_edition from './assets/purplecow-limited-edition.png';
import guarantee from './assets/purplecow-guarantee.jpg'

function PurpleCow() {
    const categories = [
        { name: 'Tubs', link: '/PurpleCowTubResults', image: tubs },
        { name: 'Cups', link: '/PurpleCowCupResults', image: cup },
        { name: 'Sandwiches, Bars, & Ice Pops', link: '/PurpleCowBarResults', image: bars },
        { name: 'Cones', link: '/PurpleCowConesResults', image: cones },
        { name: 'Limited Edition Flavors', link: '/PurpleCowLimitedResults', image: limited_edition },
    ];

    return (
        <BrandTemplate
            brandName="Purple Cow"
            bannerImage={banner}
            bannerGuarantee={guarantee}
            brandDescription="Over 60 years and 40 flavors, Purple Cow continues to serve up smiles one delightful scoop after another."
            brandInfoBgColor="#582a82"
            brandTextBgColor="#ffffff"
            shopCategories={categories}
            resultsBrand="Purple Cow"
            showArrows={false}
        />
    );
}

export default PurpleCow;
