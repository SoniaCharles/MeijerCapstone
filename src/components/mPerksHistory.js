import {  useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import React from 'react';
import { Link } from 'react-router-dom';
import { GetCustomersTransactions } from '../services/transactions';
import { GetProductsImgURL } from '../services/products';
import { Row, Col } from 'react-bootstrap';
import './mPerksHistory.css'

const MPerksHistory = React.memo(() => {
    const transactions = useSelector(state => state.transactionsReducer.transactions);
    const imagesFromSelector = useSelector(state => state.productsReducer.product_img_urls);
    const dispatch = useDispatch();

    const [loading, setLoading] = useState(true);
    const [loadingImages, setLoadingImages] = useState(true);
    const image_URLs_array = transactions.map(t => t.products_Purchased.split(',')).flat();
    const uniqueArray = [...new Set(image_URLs_array)];
    const formatted_URLs_array = image_URLs_array.map(product => {
        // split into wors by spaces, hyphens, or periods
        return product.split(/[\s\-\.]/)
        // capitalize the first letter, lowercase rest of each word
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        // Join words back together with original separator
        .join(product.match(/[\s\-\.]/) ? product.match(/[\s\-\.]/)[0] : '');
    });
    
    
    

    useEffect(() => {
        
        const fetchData = async () => {
            const id = localStorage.getItem('customerID');
            console.log('id/mperkshistory.js:', id);
            await GetCustomersTransactions(dispatch, id);

            // await GetProducts(dispatch, props.brand, props.category, props.sort);
            setLoading(false);
        };

        fetchData();
        
    }, []);


    useEffect(() => {
        
        const fetchData = async () => {
            
            const numberOfCalls = Math.ceil(uniqueArray.length / 20);
            
            console.log("unique", uniqueArray);
            for (let i = 0; i < numberOfCalls; i++) {
                const arrayChunk = uniqueArray.slice(i * 20, (i + 1) * 20);

                await GetProductsImgURL(dispatch, arrayChunk);

            }
            

            // await GetProducts(dispatch, props.brand, props.category, props.sort);
            setLoadingImages(false);
        };

        fetchData();
        
    }, [transactions]);

    

    
    

    // Check if images are loaded
    const isImagesLoaded = Object.keys(imagesFromSelector).length > 0;

    // Prevent rendering until images are loaded
    if (!isImagesLoaded) {
        console.log("imagesfromselector:", imagesFromSelector);
        return (
            <div className="loader-history">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <Row>
            {transactions.map(t => 
                    <ListRow key={t.transactionID} transaction={t} imageURLS={imagesFromSelector}/>
            )}
        </Row>
           
    );

});


const ListRow = ({ transaction, imageURLS }) => {
    const dispatch = useDispatch();

    const [loading, setLoading] = useState(true);
    const [images, setImages] = useState([]);

    const handleImageLoad = () => setLoading(false);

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

    for (const product of productsArray) {
        productCount[product] = (productCount[product] || 0) + 1;
        
    }

    const imageUrl = imageURLS

    useEffect(() => {
        setLoading(true);
    }, [])

    const totalProductCount = Object.values(productCount).reduce((sum, count) => sum + count, 0);
    

    console.log("transaction mperks", transaction.transactionId);

    const CloseOrderOverlay = () => {
        // setOrderOverlayVisible(false);
        document.body.style.overflow = '';
    };

    function toTitleCase(str) {
        // Split the string into words
        return str.toLowerCase()
            .split(' ')
            .map(word => word.charAt(0).toUpperCase() + word.slice(1))
            .join(' ');
    }

    
    return (
        <div className="info-row grey">        
            <div className="date-col">
                {/* <p>{transaction.date_Time.split('@')[0].trim()}</p> */}
                <Link className="receipt-link" to="/OrderPage"
                    state={{ transactionId: transaction.transactionId }}
                    onClick={CloseOrderOverlay}
                >
                    <p className="mperks-about-link">{transaction.date_Time.split('@')[0].trim()} </p>
                </Link>
            </div>
            <div className="total-col">
                <p>${transaction.total.toFixed(2)}</p>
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
                        <div className="oh-item" key={product.trimStart()}>
                            {loading && (
                                <div className="loader-history">
                                    <div className="spinner"></div>
                                </div>

                            )}
                            <img 
                            src={imageURLS[product.trimStart()]} 
                            alt={product.trimStart()} 
                            className="oh-item-image"
                            onLoad={handleImageLoad}
                            />
                            {/* <p>{toTitleCase(product)}</p> */}
                            <p>x{count}</p>
                        </div>
                    ))}    
                </div>
            </div>
        </div>    
    );    


}

export default MPerksHistory;