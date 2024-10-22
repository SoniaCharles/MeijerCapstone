import { ActionCreators } from '../app/cartReducer';
import axios from 'axios'

const axiosInstance = axios.create({
    baseURL: 'https://mperks-simplygive24-backend-atekbqh6gwdkgffj.eastus2-01.azurewebsites.net/cart'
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