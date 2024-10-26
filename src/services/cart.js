import { ActionCreators } from '../app/cartReducer';
import axios from 'axios'

const axiosInstance = axios.create({
    baseURL: 'http://localhost:5293/cart'
})

export const GetCartItems = async (dispatch) => {
    const user = localStorage.getItem('customerID');
    try {

        const { data } = await axiosInstance.get('/GetCartItems/' + user, {
        });
        

        dispatch(ActionCreators.setCart(data));

    } catch (error) {
        console.error('Error!', error);
    }
};

export const ClearCart = async (dispatch) => {
    const user = localStorage.getItem('customerID');
    try {

        await axiosInstance.post('/ClearCart/' + user, {
        });
        

        dispatch(ActionCreators.clearCart());

    } catch (error) {
        console.error('Error!', error);
    }
};