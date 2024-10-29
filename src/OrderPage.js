import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { GetTransaction } from './services/transactions';
import { useDispatch, useSelector } from "react-redux";
import { Row, Col } from 'react-bootstrap';
import SkeletonLoader from './components/Skeleton';
import m_logo from './assets/m-transparent.png'
import './OrderPage.css'

function OrderPage() {
    const dispatch = useDispatch();
    const location = useLocation();
    const [loading, setLoading] = useState(true);
    const transaction = useSelector(state => state.transactionsReducer.currentTransaction);
    const data = location.state;
    const initialIdRef = useRef(data.transactionId);

    console.log("orderpage.js:data.transactionId line 17:", data.transactionId);

    useEffect(() => {
        const fetchData = async () => {
            await GetTransaction(dispatch, data.transactionId);
            setLoading(false);
        };

        fetchData();

        console.log("transaction:",transaction);
    
    }, [dispatch, data.transactionID, transaction]);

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
        <div className="main-div">
            <div class="page-nav">
                <Link to="/" class="page-nav-link">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <Link to="/mPerks" class="page-nav-link">
                    <p>mPerks</p>
                </Link>
                <p> | </p>
                <p>Receipt</p>
            </div>
            <h1 className="receipt-title">Order Receipt</h1>
            <div className="receipt">
                <img src={m_logo} className="receipt-logo" />
                <table className='receipt-table'>
                    <thead>
                        <tr>
                            <th>ITEM</th>
                            <th>QTY</th>
                            <th>PRICE</th>
                        </tr>
                    </thead>
                    <tbody>
                        {Object.entries(productCount).map(([product, count]) => (
                            <tr key={product}>
                                <td>{product}</td>
                                <td>{count}</td>
                                {/* <td>${(transaction.productPrices[product] || 0).toFixed(2)}</td> */}
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className='summary'>
                    <p>Discount: ${transaction.discount.toFixed(2)}</p>
                    <p>Amount Donated: ${transaction.donation.toFixed(2)}</p>
                    <h2>Total: ${transaction.total.toFixed(2)}</h2>
                </div>
            </div>
        </div>
    );
    
    // return (
    //     <div className='main-div'>
    //         <h1>Order </h1>
    //         {loading ? (
    //             // If loading, show skeleton loaders
    //             <Col className='loader'>
    //                 <SkeletonLoader />
    //             </Col>
    //         ) : (
    //             transaction ? (
    //                 <div className='order-list'>
    //                     {Object.entries(productCount).map(([product, count]) => (
    //                         <div key={product}>
    //                             <p>{product}: {count}</p>
                                
    //                         </div>
    //                     ))}
                    
    //                     <h3>Discount: ${transaction.discount.toFixed(2)}</h3>
    //                     <h3>Amount Donated: ${transaction.donation.toFixed(2)}</h3>
    //                     <h2>Total: ${transaction.total.toFixed(2)}</h2>
    //                 </div>
                    
    //             ) : (
    //                 <p>No transaction found.</p>
    //             )        
    //         )}    
    //     </div>
     
      
    // );
}
  
export default OrderPage;