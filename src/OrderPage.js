import React, { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { GetTransaction } from './services/transactions';
import { useDispatch, useSelector } from "react-redux";
import { Row, Col } from 'react-bootstrap';
import SkeletonLoader from './components/Skeleton';
import './OrderPage.css'

function OrderPage() {
    const dispatch = useDispatch();
    const location = useLocation();
    const [loading, setLoading] = useState(true);
    const transaction = useSelector(state => state.transactionsReducer.currentTransaction);
    const data = location.state;
    const initialIdRef = useRef(data.id);

    // console.log("id:", data.id)

    useEffect(() => {
        const fetchData = async () => {
            if (!transaction || transaction.id !== data.id) {
                await GetTransaction(dispatch, initialIdRef.current);
            }    
            setLoading(false);
        };


        fetchData();

        console.log("transaction:",transaction);
    
    }, [dispatch, data.id, transaction]);

    // Check if transaction is loaded and not undefined
    if (loading) {
        return (
            <Row>
                <Col className='loader'>
                    <SkeletonLoader />
                </Col>
            </Row>
        );
    }

    if (!transaction) {
        return (
            <Row>
                <p>No transaction found.</p>
            </Row>
        );
    }
    
    const productCount = {};
    const productsArray = transaction.products_Purchased.split(',');
    const formattedArray = productsArray.map(product => {
        // split into wors by spaces, hyphens, or periods
        return product.split(/[\s\-\.]/)
        // capitalize the first letter, lowercase rest of each word
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        // Join words back together with original separator
        .join(product.match(/[\s\-\.]/) ? product.match(/[\s\-\.]/)[0] : '');
    });

    for (const product of formattedArray) {
        productCount[product] = (productCount[product] || 0) + 1;
    }

    console.log(productCount);
    
    return (
        <div className='main-div'>
            <h1>Order </h1>
            {loading ? (
                // If loading, show skeleton loaders
                <Col className='loader'>
                    <SkeletonLoader />
                </Col>
            ) : (
                transaction ? (
                    <div className='order-list'>
                        {Object.entries(productCount).map(([product, count]) => (
                            <div key={product}>
                                <p>{product}: {count}</p>
                                
                            </div>
                        ))}
                    
                        <h3>Discount: ${transaction.discount.toFixed(2)}</h3>
                        <h3>Amount Donated: ${transaction.amount_Donated.toFixed(2)}</h3>
                        <h2>Total: ${transaction.total.toFixed(2)}</h2>
                    </div>
                    
                ) : (
                    <p>No transaction found.</p>
                )        
            )}    
        </div>
     
      
    );
}
  
export default OrderPage;