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
                        <h2>flavor</h2>
                        <label>
                            <input type="checkbox" />
                            caramel (1)
                        </label>
                        

                    </div>
                </div>
                <div className='product-grid-with-facets__product-grid col-md-9'>
                    <div className='product-grid row'>
                        <Provider store={store}>
                            <ProductList brand= {props.brand} category= {props.category} />
                        </Provider> 
                    </div>
                     
                </div>
    </div>

}