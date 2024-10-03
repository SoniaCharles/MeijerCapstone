import {  useEffect } from 'react';
import React from 'react';
import ProductList from './ProductList';
import store from '../app/store';
import { Provider } from 'react-redux';

export default (props) => {

    return <div className='row'>
                <div className='filters'>
                    <h2>Filters</h2>
                    <br />
                    <h3>shop by category</h3>
                    <br />
                    <p>Gorcery (40)</p>
                </div>
                <div className='product-grid'>
                    <Provider store={store}>
                        <ProductList brand= {props.brand} category= {props.category} />
                    </Provider>  
                </div>
    </div>

}