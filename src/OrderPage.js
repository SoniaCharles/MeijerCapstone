import React, { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { GetTransaction } from './services/transactions';
import { useDispatch, useSelector } from "react-redux";
import { Row, Col } from 'react-bootstrap';
import SkeletonLoader from './components/Skeleton';
import m_logo from './assets/m-transparent.png'
import './OrderPage.css'
import DownloadReceiptPdf from './components/DownloadReceiptPdf'; 

function OrderPage() {
    const dispatch = useDispatch();
    const location = useLocation();
    const [loading, setLoading] = useState(true);
    const transaction = useSelector(state => state.transactionsReducer.currentTransaction);
    const locationState  = location.state;
    console.log("transactionID orderpage:", locationState?.transactionId );
    // const initialIdRef = useRef(data.transactionId);

    

    useEffect(() => {
        const fetchData = async () => {
            await GetTransaction(dispatch, locationState?.transactionId);
            setLoading(false);
        };

        fetchData();

        console.log("transaction:",transaction);
    
    }, []);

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
    const productPrices = {};
    const productsArray = transaction.products_Purchased.split(',').map(product => product.trim());
    const pricesArray = transaction.product_Prices.replace(/^,/, "").split(','); 
    const formattedArray = productsArray.map(product => {
        // split into wors by spaces, hyphens, or periods
        return product.split(/[\s\-\.]/)
        // capitalize the first letter, lowercase rest of each word
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        // Join words back together with original separator
        .join(product.match(/[\s\-\.]/) ? product.match(/[\s\-\.]/)[0] : '');
    });
    let i = 0;

    for (const product of formattedArray) {
        productCount[product] = (productCount[product] || 0) + 1;
        productPrices[product] = pricesArray[i];
        i++;
    }



    console.log(productCount);

    return (
        <DownloadReceiptPdf> 
        <div className="main-div">
            <div className="page-nav">
                <Link to="/">Meijer</Link>
                <span> | </span>
                <Link to="/mPerks">mPerks</Link>
                <span> | </span>
                <Link to="/OrderHistory">Order History</Link>
                <span> | </span>
                <span>Order Receipt</span>
            </div>
            <h1 className="receipt-title">Order Receipt</h1>
            <div className="receipt" id="receipt-content">
                <img src={m_logo} className="receipt-logo" />
                <p>{transaction.date_Time}</p>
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
                                <td>{count} @ {productPrices[product]}</td>
                                <td>{(productPrices[product] * count).toFixed(2)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className='summary'>
                    <p>Discount: ${transaction.discount.toFixed(2)}</p>
                    <p>Amount Donated: <strong>${transaction.donation.toFixed(2)}</strong></p>
                    <p>Tax: ${(transaction.total*(0.06/1.06)).toFixed(2)}</p>
                    <h2>Total: ${transaction.total.toFixed(2)}</h2>
                </div>
            </div>
        </div>
        </DownloadReceiptPdf>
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