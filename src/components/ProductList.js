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
        height: '400px',
        width: '87%',
        borderRadius: '4px',
        boxShadow: '0 0 6px 0 rgba(70, 72, 82, 0.2)',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#fff',
        margin:'auto',
        textAlign: 'center',
        alignItems: 'center',
    
    };
    const nameStyle = {
        color: '#2a2e30',
        font: 'Source Sans Pro',
        fontSize: '14px',
        fontWeight: '400',
        letterSpacing: '.16px',
        lineHeight: '18px',
        marginBottom: '0',
    };

    const imageStyle = {
        height: '160px',
        width: '160px',
        position: 'relative',
        
       
    };
    const priceStyle = {
        position: 'relative',
        marginRight: 'auto',

    }
    const buttonBox = {
        display: 'flex',
        alignItems: 'flex-start',
        width: '100%',
    };

    return <div style={divStyle}>
        <img src={product.img_URL} style={imageStyle} alt={product.item} />
        <div style={buttonBox}>
            <AddToCartButton />
        </div>
        
        <h2 style={nameStyle}>{product.item}</h2>
        <h3>${product.retail_Price}</h3>
        
        
    </div>
}