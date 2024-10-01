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


    const flexboxStyle = {
        marginBottom: '24px',
        flex: '0 0 25%',
        maxWidth: '25%',


    };

    return products.map(e => 
        <div style={flexboxStyle}>
            <ListRow product={e} />
        </div>
        );    
   
}

const ListRow = ({ product }) => {

    const divStyle = {
        height: '500px',
        width: '85%',
        borderRadius: '4px',
        boxShadow: '0 0 6px 0 rgba(70, 72, 82, 0.2)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        margin:'auto',
    
    };
    const nameStyle = {
        color: '#2a2e30',
        font: 'Source Sans Pro',
        fontSize: '14px',
        fontWeight: '400',
        letterSpacing: '.16px',
        lineHeight: '18px',
        marginBottom: '0',
        marginLeft: '15px',
        marginRight: '15px',
    };
    const imageDiv = {
        justifyContent: 'center'
    }

    const imageStyle = {
        height: '160px',
        width: '160px',
        position: 'relative',
        
       
    };
    const priceDiv = {
        textAlign: 'left',
        
    };
    
    const buttonBox = {
        display: 'flex',
        width: '100%',
    };
    const inStockStyle = {
        fontSize: '3',
        marginTop: '0'
    };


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

    return <div style={divStyle}>
        <div style={imageDiv}>
            <img src={product.img_URL} style={imageStyle} alt={product.item} />
        </div>
        
        <div style={buttonBox}>
            <AddToCartButton />
        </div>
         
        <h2 style={nameStyle}>{formatted_item}</h2>
        
        <div style={priceDiv}>
            <h3 style={{ marginLeft: '10px', marginBottom: '0px' }}>${product.retail_Price}</h3>
        </div>
       
        
        
        <hr  style={{ width:"85%", color:"gray", size:"1", marginTop: "40px" }}></hr>
        <p style={inStockStyle}>In Stock</p>
        
        
    </div>
}