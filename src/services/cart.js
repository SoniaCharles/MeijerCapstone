import { ActionCreators } from '../app/cartReducer';
import axios from 'axios'

const axiosInstance = axios.create({
    baseURL: 'http://localhost:5293/cart/GetCartItems'
})

export const GetCartItems = async (dispatch) => {
    try {

        const { data } = await axiosInstance.get('/', {
        });
        

        dispatch(ActionCreators.setCart(data));

    } catch (error) {
        console.error('Error!', error);
    }
};