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
                        <h2>sort by</h2>
                        <label>
                        <span 
                            style={{ color: 'blue', cursor: 'pointer' }} 
                            onClick={handleTextClick}
                        >
                            A - Z
                        </span>
                        </label>
                        

                    </div>
                </div>
                <div className='product-grid-with-facets__product-grid col-md-9'>
                    <div className='product-grid row'>
                        <Provider store={store}>
                            <ProductList brand= {props.brand} category= {props.category} sort= {props.sort} />
                        </Provider> 
                    </div>
                     
                </div>
    </div>

}

const handleTextClick = () => {
    alert('Text was clicked!');
  };