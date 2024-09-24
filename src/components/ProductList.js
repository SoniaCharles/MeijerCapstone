import { React, useEffect } from 'react';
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
        <div style={{ marginBottom: '1rem' }}>
            <ListRow product={e} />
        </div>
        );
    
   
}

const ListRow = ({ product }) => {
    return <div>
        <Row>

            <Col>{product.brand}</Col>
            <Col>{product.item_name}</Col>
            <Col>{product.upc}</Col>
            <Col>{product.retail_price}</Col>
            <Col>{product.description}</Col>
            <Col>{product.img_url}</Col>
            <img src={product.img_url} alt="product image" />
        </Row>
        <hr />
    </div>
}