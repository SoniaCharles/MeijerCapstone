import {  useEffect, useState } from 'react';
import React from 'react';
import { useDispatch, useSelector } from "react-redux";
import { GetProducts, SearchProducts } from '../services/products';
import { Row, Col } from 'react-bootstrap';
import AddToCartButton from './AddToCartButton';
import './ProductList.css';
import Skeleton from 'react-loading-skeleton';
import './Skeleton.css'
import SkeletonLoader from './Skeleton';


export default (props, { route }) => {
    // useDispatch is a React-Redux hook that provides access to the dispatch function
    // This dispatch function allows components to send actions to the Redux store, which in turn triggers reducers to update the store's state.  
    const dispatch = useDispatch();
    // this is where we store the products we want to be displayed on the page
    const products = useSelector(state => state.productsReducer.products);
    const [loading, setLoading] = useState(true);

    const [userID, setUserID] = useState(null);


    const user = localStorage.getItem('customerID');
   
    useEffect(() => {

        const storedUserID = localStorage.getItem('CustomerID');
        if (storedUserID) {
            setUserID(storedUserID);
        }
    }, []);

    useEffect(() => {
        // Fetch products based on props and `sort`
        const fetchData = async () => {
            setLoading(true); // Set loading to true before fetching
            if (props.search == null) {
                await GetProducts(dispatch, props.brand, props.category, props.sort);
            } else {
                await SearchProducts(dispatch, props.search, props.sort);
                
            }
            setLoading(false); // Set loading to false after fetching
        };

        fetchData();
            
    }, [dispatch, props.brand, props.category, props.search, props.sort]);
        
    
    console.log("productlist.js:",products);

    return (
        <Row>
            {loading ? (
                // If loading, show skeleton loaders
                <div className="loader-product-list">
                    <div className="spinner"></div>
                </div>
            ) : (
                products.length === 0 ? (
                  // If products array is empty, show a message
                  <Col>
                    <p>No products found.</p>
                  </Col>
            ) : (
                products.map(e => (
                    <Col key={e.id} className='product-grid__product col-xssm-6 col-lg-4 col-xl-3'>
                        <ListRow product={e} userID= {user}/>
                    </Col>
                ))
              )  
            )}
        </Row>
           
    );
}

const ListRow = ({ product, userID }) => {
    const words = product.item.split(/\s+/);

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
            <img src={product.img_URL} className="image-style" alt={product.item} loading='lazy' />
        </div>
        
        <div className="button-box">
            <AddToCartButton id={product.product_Index} userId = {userID}/>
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