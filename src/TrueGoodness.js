import React from 'react';
import BrandTemplate from './BrandTemplate';
import logo from './assets/truegoodness_logo.png';
import dairy from './assets/truegoodness-dairy.png';
import frozen from './assets/truegoodness-frozen.png';
import pantry from './assets/truegoodness-pantry.png';
import pet from './assets/truegoodness-pet.png';
import produce from './assets/truegoodness-produce.png';
import snacks from './assets/truegoodness-snacks.png';
import guarantee from './assets/truegoodness-guarantee.jpg'

function TrueGoodness() {
    const categories = [
        { name: 'Dairy', link: '/TrueGoodnessDairy', image: dairy },
        { name: 'Snacks', link: '/TrueGoodnessSnacks', image: snacks },
        { name: 'Produce', link: '/TrueGoodnessProduce', image: produce },
        { name: 'Frozen', link: '/TrueGoodnessFrozen', image: frozen },
        { name: 'Pantry', link: '/TrueGoodnessPantry', image: pantry },
        { name: 'Pet Care', link: '/TrueGoodnessPantry', image: pet },
    ];

    return (
        <BrandTemplate
            brandName="True Goodness"
            bannerImage={logo}
            bannerGuarantee={guarantee}
            brandDescription="True Goodness by Meijer® offers wholesome, organic, and full-flavored foods the way nature intended—free from artificial flavors and preservatives."
            brandInfoBgColor="#1a4438"
            brandTextBgColor="#ffffff"
            shopCategories={categories}
            resultsBrand="True Goodness"
            showArrows={true}
        />
    );
}

export default TrueGoodness;
