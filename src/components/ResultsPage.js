import {  useEffect, useState } from 'react';
import React from 'react';
import ProductList from './ProductList';
import store from '../app/store';
import { Provider } from 'react-redux';
import './ResultsPage.css'
import { Col } from 'react-bootstrap';
import SkeletonLoader from './Skeleton';
import './Skeleton.css'


export default (props) => {

    const [loading, setLoading] = useState(true);
    const [sort, setSort] = useState('normal');

    const handleA_ZTextClick = () => {
        setSort('alpha');
        console.log('Sorting by A-Z!');
    };
    const handleZ_ATextClick = () => {
        setSort('z_a');
        console.log('Sorting by Z-A!');
    };
    const handlePriceLowTextClick = () => {
        setSort('pricel_h');
        console.log('Sorting by price (low to high)!');
    };
    const handlePriceHighTextClick = () => {
        setSort('priceh_l');
        console.log('Sorting by price (high to low)!');
    };

    useEffect(() => {
        console.log('Current sorting: ${sort}');
    }, [sort]);

    return <div className='row'>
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
                <div className='product-grid-with-facets__product-grid col-md-9'>
                    <div className='product-grid row'>
                        <Provider store={store}>
                            <ProductList brand= {props.brand} category= {props.category} sort= {sort} />
                        </Provider> 
                    </div>
                     
                </div>
    </div>



}

