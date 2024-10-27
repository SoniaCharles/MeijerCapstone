import { ActionCreators } from '../app/cartReducer';
import axios from 'axios'

import {fetchcartItems} from '../services/CartItem'


const axiosInstance = axios.create({
    baseURL: 'http://localhost:5293/cart'
})

export const GetCartItems = async (dispatch, userID) => {
    try {

        const { data } = await axiosInstance.get('/GetCartItems/' + userID, {
        });
        

        dispatch(ActionCreators.setCart(data));

    } catch (error) {
        console.error('Error!', error);
    }
};

export const ClearCart = async (dispatch, userID) => {
    try {
        const response = await fetch('http://localhost:5293/cart/ClearCart/' + userID, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        const data = await response.text();
        console.log('Cleart Cart! ', data);
        if(response.ok)
        {
            fetchcartItems([]);
        }
    } catch (err) {
        console.error('Error clearing the cart', err);
    }
};