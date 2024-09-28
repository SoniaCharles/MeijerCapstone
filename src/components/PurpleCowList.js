import {  useEffect } from 'react';
import React from 'react';
import { useDispatch, useSelector } from "react-redux";
import { GetProducts } from '../services/products';
import { Row, Col } from 'react-bootstrap';

export default () => {
    const dispatch = useDispatch();
    const products = useSelector(state => state.productsReducer.products);

    useEffect(() => {
        GetProducts(dispatch);
    }, []);



    return products.map(e => 
        <div style={{ marginBottom: '1rem'}}>
            <ListRow product={e} />
        </div>
        );
   
    
   
}

const ListRow = ({ product }) => {
    return <div>
        <Row>

            <Col>{product.item}</Col>
            <Col>{product.retail_Price}</Col>
            <img src={product.img_URL} alt={product.item} />
        </Row>
        <hr />
    </div>
}