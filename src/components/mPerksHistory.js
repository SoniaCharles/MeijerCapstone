import {  useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import React from 'react';
import { Link } from 'react-router-dom';
import { GetCustomersTransactions } from '../services/transactions';
import { GetProductsImgURL } from '../services/products';
import { Row, Col } from 'react-bootstrap';
import './mPerksHistory.css'

// used in the mperkshistory overlay to display customer's order history
const MPerksHistory = React.memo(() => {
    // this is where the user's transactions from the transactions_test table are stored
    const transactions = useSelector(state => state.transactionsReducer.transactions);
    // this is where we store the img urls from our products table for the users products
    const imagesFromSelector = useSelector(state => state.productsReducer.product_img_urls);
    // useDispatch is a React-Redux hook that provides access to the dispatch function
    // This dispatch function allows components to send actions to the Redux store, which in turn triggers reducers to update the store's state.  
    const dispatch = useDispatch();

    // used to keep track of if our data has loaded yet
    const [loading, setLoading] = useState(true);
    const [loadingImages, setLoadingImages] = useState(true);

    // here we are creating an array of the products purchased by the user
    // we will take this list and pass it to our API call below to get the image urls for all these products 
    const image_URLs_array = transactions.map(t => t.products_Purchased.split(',')).flat();
    // this removes all duplicates in our array
    const uniqueArray = [...new Set(image_URLs_array)];
    // in our db our products are stored in all caps, this code correctly formats the words 
    const formatted_URLs_array = image_URLs_array.map(product => {
        // split into words by spaces, hyphens, or periods
        return product.split(/[\s\-\.]/)
        // capitalize the first letter, lowercase rest of each word
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        // Join words back together with original separator
        .join(product.match(/[\s\-\.]/) ? product.match(/[\s\-\.]/)[0] : '');
    });
    
    
    
    // react hook that allows us to fetch data from our API calls
    useEffect(() => {
        
        const fetchData = async () => {
            // get the current customer id
            const id = localStorage.getItem('customerID');
            // make api call
            await GetCustomersTransactions(dispatch, id);

            // change loading variable to have data appear
            setLoading(false);
        };

        fetchData();
    // empty dependency array so this is only called once    
    }, []);


    useEffect(() => {
        
        const fetchData = async () => {
            
            // this dictates how many times we need to make our api calls.
            // since these api calls sometimes require very long urls to make the requests
            // and microsoft azure only allows a certain number of characters in httpget requests
            // we need to break up the big url into multiple little urls
            // I have it set to allow 20 products per call. this number can probably be increased I
            // just guessed this number and had no problems with it. to reduce the number of api calls
            // you should increase the 20 here and below in the arrayChunk variable
            const numberOfCalls = Math.ceil(uniqueArray.length / 20);
            
            // for loop
            for (let i = 0; i < numberOfCalls; i++) {
                // uniqueArray.slice(start, end) takes a portion of the array from the index start up to (but not including) end
                const arrayChunk = uniqueArray.slice(i * 20, (i + 1) * 20);

                await GetProductsImgURL(dispatch, arrayChunk);

            }
            
            setLoadingImages(false);
        };

        fetchData();
    // this makes it so everytime transactions changes this is called. idk if this is necessary    
    }, [transactions]);

    

    
    

    // Check if images are loaded
    const isImagesLoaded = Object.keys(imagesFromSelector).length > 0;

    // Prevent rendering until images are loaded
    if (!isImagesLoaded) {
        return (
            <div className="loader-history">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <Row>
            {/* loops through each transaction and pass its values to the ListRow element
            to have our data show up on our web page*/}
            {transactions.map(t => 
                    <ListRow key={t.transactionID} transaction={t} imageURLS={imagesFromSelector}/>
            )}
        </Row>
           
    );

});

// this is what causes each row on the mperkshistory overlay to show up in  frontend
const ListRow = ({ transaction, imageURLS }) => {
    const dispatch = useDispatch();

    const [loading, setLoading] = useState(true);
    const [images, setImages] = useState([]);

    const handleImageLoad = () => setLoading(false);

    const productCount = {};
    const productsArray = transaction.products_Purchased.split(',').map(product => product.trim());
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

    // this calculates the total number of products purchased in the transaction
    const totalProductCount = Object.values(productCount).reduce((sum, count) => sum + count, 0);
    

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
                <Link className="receipt-link" to="/OrderPage"
                    state={{ transactionId: transaction.transactionId }}
                    onClick={CloseOrderOverlay}
                >
                    <p className="mperks-about-link">{transaction.date_Time.split('@')[0].trim()} </p>
                </Link>
            </div>
            {/* transaction total */}
            <div className="total-col">
                <p>${transaction.total.toFixed(2)}</p>
            </div>
            {/* points from purchase */}
            <div className="points-col">
                <p className="point-addition">+{transaction.mPerks_points}</p>
            </div>
            {/* donation from purchase */}
            <div className="donation-col">
                <p>${transaction.donation}</p>
            </div>
            {/* total number of items */}
            <div className="quantity-col">
                <p>{totalProductCount}</p>
            </div>
            {/* all items and images from purchase */}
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
                            <p>x{count}</p>
                        </div>
                    ))}    
                </div>
            </div>
        </div>    
    );    


}

export default MPerksHistory;