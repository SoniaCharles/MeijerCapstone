import React from 'react';
import {  useEffect, useState } from 'react';
import { useDispatch, useSelector } from "react-redux";
import { Row, Col } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom'
import SkeletonLoader from './Skeleton';
import { GetTransactions, GetCustomersTransactions } from '../services/transactions';

import './Orders.css'

export default (props, { route }) => {
    const dispatch = useDispatch();
    const transactions = useSelector(state => state.transactionsReducer.transactions);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const [userID, setUserID] = useState(null);

    useEffect(() => {

        const storedUserID = localStorage.getItem('customerID');
        if (storedUserID) {
            setUserID(storedUserID);
        }
    }, []);

    useEffect(() => {
        const fetchData = async () => {
            const id = localStorage.getItem('customerID');
            await GetCustomersTransactions(dispatch, id);
            setLoading(false);
        };

        fetchData();
        
    }, [dispatch]);

    const OpenOrderPage = async (transactionId) => {
           
        const data = {transactionId: transactionId};
        navigate('/OrderPage', {state: data});
        
    };
    return (
        <div>
            {loading ? (
                <div className='loader'>
                    <SkeletonLoader />
                </div>
            ) : (
                <div className="button-container">
                    {transactions.map(e => (
                        <button 
                            key={e.transactionID}
                            onClick={() => OpenOrderPage(e.transactionId)} 
                            className="oh-button">
                            {e.date_Time}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}