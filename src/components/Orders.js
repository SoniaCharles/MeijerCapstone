import React from 'react';
import {  useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { Row, Col } from 'react-bootstrap';
import { Link } from 'react-router-dom'
import SkeletonLoader from './Skeleton';
import { GetTransactions } from '../services/transactions';
import './Orders.css'

export default (props, { route }) => {
    const dispatch = useDispatch();
    const transactions = useSelector(state => state.transactionsReducer.transactions);
    const [loading, setLoading] = useState(true);

    const [userID, setUserID] = useState(null);

    useEffect(() => {

        const storedUserID = localStorage.getItem('CustomerID');
        if (storedUserID) {
            setUserID(storedUserID);
        }
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            await GetTransactions(dispatch);
            setLoading(false);
        };

        fetchData();

       
        
    }, [dispatch]);

    return (
        <Row>
            {loading ? (
                // If loading, show skeleton loaders
                <Col className='loader'>
                    <SkeletonLoader />
                </Col>
            ) : (
                transactions.map(e => 
                    <Col key={e.id}>
                        <ListRow transaction={e} userID= {userID}/>
                    </Col>
                    
                )
            )}
        </Row>
           
    );
}

const ListRow = ({ transaction, userID }) => {
    return <div>
        <Link to="/OrderHistory">
            <p>{transaction.date_Time}</p>
        </Link>
        <br />
    </div>
}    
    // const words = product.item.split(/\s+/);

    // for (let i = 0; i < words.length; i++) {
    //     const word = words[i];
    //     if (word.length > 0) {
    //         // Capitalize the first letter, make the rest lowercase
    //         words[i] = word[0].toUpperCase() + word.slice(1).toLowerCase();
    //     }
    // }

    // // Join the words back into a single string
    // const formatted_item = words.join(' ');
    // // console.log('formatted: ', formatted_item);

    // return <div className="product-tile">
    //     <div className="image-div">
    //         <img src={product.img_URL} className="image-style" alt={product.item} loading='lazy' />
    //     </div>
        
    //     <div className="button-box">
    //         <AddToCartButton item={product.product_Index} UserId = {userID}/>
    //     </div>
         
    //     <h2 className="name-style">{formatted_item}</h2>
        
    //     <div className="price-div">
    //         <h3 style={{ marginLeft: '10px', marginBottom: '0px' }}>${product.retail_Price}</h3>
    //     </div>
        
    //     <hr  style={{ width:"85%", color:"gray", size:"1", marginTop: "40px" }}></hr>
    //     <div className='in-stock-div'>
    //         <p className="in-stock-style">In Stock</p>
    //     </div>  
        
    // </div>
