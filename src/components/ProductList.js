import {  useEffect } from 'react';
import React from 'react';
import { useDispatch, useSelector } from "react-redux";
import { GetProducts } from '../services/products';
import { Row, Col } from 'react-bootstrap';
import AddToCartButton from './AddToCartButton';
import './ProductList.css';


export default (props) => {
    const dispatch = useDispatch();
    const products = useSelector(state => state.productsReducer.products);

    useEffect(() => {
        GetProducts(dispatch, props.brand, props.category);
    }, []);


    return products.map(e => 
        <div className='product-grid__product col-xssm-6 col-lg-4 col-xl-3'>
            <ListRow product={e} />
        </div>
        );    
   
}

const ListRow = ({ product }) => {


    const words = product.item.split(/\s+/);
    // console.log('not formatted: ', words);

    for (let i = 0; i < words.length; i++) {
        const word = words[i];
        if (word.length > 0) {
            // Capitalize the first letter, make the rest lowercase
            words[i] = word[0].toUpperCase() + word.slice(1).toLowerCase();
        }
    }

    // Join the words back into a single string
    const formatted_item = words.join(' ');
    // console.log('formatted: ', formatted_item);

    return <div className="product-tile">
        <div className="image-div">
            <img src={product.img_URL} className="image-style" alt={product.item} />
        </div>
        
        <div className="button-box">
            <AddToCartButton />
        </div>
         
        <h2 className="name-style">{formatted_item}</h2>
        
        <div className="price-div">
            <h3 style={{ marginLeft: '10px', marginBottom: '0px' }}>${product.retail_Price}</h3>
        </div>
        
        <hr  style={{ width:"85%", color:"gray", size:"1", marginTop: "40px" }}></hr>
        <div className='in-stock-div'>
            <p className="in-stock-style">In Stock</p>
        </div>
        
        
        
    </div>
}