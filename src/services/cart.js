import { ActionCreators } from '../app/cartReducer';
import axios from 'axios'

const axiosInstance = axios.create({
    baseURL: 'http://localhost:5293/cart'
})

export const GetCartItems = async (dispatch) => {
    try {

        const { data } = await axiosInstance.get('/GetCartItems/', {
        });
        

        dispatch(ActionCreators.setCart(data));

    } catch (error) {
        console.error('Error!', error);
    }
};

export const ClearCart = async (dispatch) => {
    try {

        await axiosInstance.post('/ClearCart/', {
        });
        

        dispatch(ActionCreators.clearCart());

    } catch (error) {
        console.error('Error!', error);
    }
};