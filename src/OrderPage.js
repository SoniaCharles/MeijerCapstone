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
    for (const product of productsArray) {
        productCount[product] = (productCount[product] || 0) + 1;
    }

    console.log(productCount);
    
    return (
        <Row>
            <h1>Order </h1>
            {loading ? (
                // If loading, show skeleton loaders
                <Col className='loader'>
                    <SkeletonLoader />
                </Col>
            ) : (
                transaction ? (
                    <div>
                        {Object.entries(productCount).map(([product, count]) => (
                            <div key={product}>
                                <p>{product}: {count}</p>
                                
                            </div>
                        ))}
                      
                        <h3>Total: ${transaction.total.toFixed(2)}</h3>
                        <h3>Discount: ${transaction.total.toFixed(2)}</h3>
                    </div>
                    
                ) : (
                    <p>No transaction found.</p>
                )        
            )}    
        </Row>
     
      
    );
}
  
export default OrderPage;