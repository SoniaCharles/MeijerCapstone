import {  useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import SkeletonLoader from './Skeleton';
import React from 'react';
import { GetCustomersTransactions } from '../services/transactions';
import { GetProductsImgURL } from '../services/products';
import { Row, Col } from 'react-bootstrap';
import './mPerksHistory.css'

const MPerksHistory = React.memo(() => {
    const transactions = useSelector(state => state.transactionsReducer.transactions);
    const dispatch = useDispatch();

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        
        const fetchData = async () => {
            const id = localStorage.getItem('customerID');
            await GetCustomersTransactions(dispatch, id);

            // await GetProducts(dispatch, props.brand, props.category, props.sort);
            setLoading(false);
        };

        fetchData();
        
    }, []);

    

    return (
        <Row>
            {loading ? (
                // If loading, show skeleton loaders
                <Col className='loader'>
                    <SkeletonLoader />
                </Col>
            ) : (
                transactions.map(t => 
                    <ListRow key={t.transactionID} transaction={t}/>
                )
            )}
        </Row>
           
    );

});

const ListRow = ({ transaction }) => {
    const images = useSelector(state => state.productsReducer.img_URLs);
    const dispatch = useDispatch();

    const [loading, setLoading] = useState(true);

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

    const totalProductCount = Object.values(productCount).reduce((sum, count) => sum + count, 0);
    
    
    // Fetch image URLs based on the products
    useEffect(() => {
        const fetchImageUrls = async () => {
            try {
                console.log(formattedArray);
                await GetProductsImgURL(dispatch, formattedArray);

                // await GetProducts(dispatch, props.brand, props.category, props.sort);
                setLoading(false);
                
            } catch (error) {
                console.error('Fetch error:', error);
            }
        };

        if (formattedArray.length > 0) {
            fetchImageUrls();
        }

        
    }, []);
    
    
    useEffect(() => {
        console.log("images: ", images);
    }, [images]);
    
    return (
        <div className="info-row grey">        
            <div className="date-col">
                <p>{transaction.date_Time.split('@')[0].trim()}</p>
            </div>
            <div className="total-col">
                <p>${transaction.total}</p>
            </div>
            <div className="points-col">
                <p className="point-addition">+{transaction.mPerks_points}</p>
            </div>
            <div className="donation-col">
                <p>${transaction.donation}</p>
            </div>
            <div className="quantity-col">
                <p>{totalProductCount}</p>
            </div>
            <div className="items-col">
                <div className="history-items grey">
                    {Object.entries(productCount).map(([product, count], index) => (
                        <div className="oh-item" key={product}>
                            <img src={images[index]} alt={product} className="oh-item-image" />
                            <p>{product}</p>
                            <p>x{count}</p>
                        </div>
                    ))}    
                    {/* <div className="oh-item">
                        <img src='https://www.meijer.com/content/dam/meijer/product/0713/73/3467/56/0713733467568_0_A1C1_0600.jpg' className="oh-item-image" />
                        <p>$3.19</p>
                        <p>x2</p>
                    </div>
                    <div className="oh-item">
                        <img src='https://www.meijer.com/content/dam/meijer/product/0713/73/3467/53/0713733467537_0_A1C1_0600.jpg' className="oh-item-image" />
                        <p>$3.99</p>
                        <p>x1</p>
                    </div> */}
                </div>
            </div>
        </div>    
    );    


}

export default MPerksHistory;