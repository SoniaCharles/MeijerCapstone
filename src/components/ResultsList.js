import React from 'react';
import { Row, Col } from 'react-bootstrap';
import AddToCartButton from './AddToCartButton';
import './ProductList.css';

const ResultsList = ({ products }) => {
    // Assuming 'products' is an array passed as a prop to ResultsList
    const user = localStorage.getItem('customerID');
    console.log("User ID in ResultsList:", user);

    // Check if products array is available and has items
    if (!products || products.length === 0) {
        return <p>No Results Found.</p>;
    }

    return (
        <Row>
            {products.map((product, index) => (
                <Col key={index} className='product-grid__product col-xssm-6 col-lg-4 col-xl-3'>
                    <ListRow product={product} userID={user} />
                </Col>
            ))}
        </Row>
    );
};

const ListRow = ({ product, userID }) => {
    // Capitalize each word in the product item name
    const formattedItem = product.item
        .split(/\s+/)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');

    return (
        <div className="product-tile">
            <div className="image-div">
                <img src={product.img_URL} className="image-style" alt={product.item} loading="lazy" />
            </div>

            <div className="button-box">
                <AddToCartButton id={product.product_Index} userId={userID} />
            </div>

            <h2 className="name-style">{formattedItem}</h2>

            <div className="price-div">
                <h3 style={{ marginLeft: '10px', marginBottom: '0px' }}>${product.retail_Price}</h3>
            </div>

            <hr style={{ width: "85%", color: "gray", size: "1", marginTop: "40px" }}></hr>
            <div className="in-stock-div">
                <p className="in-stock-style">In Stock</p>
            </div>
        </div>
    );
};

export default ResultsList;
