import { ActionCreators } from '../app/productsReducer';
import axios from 'axios'

const axiosInstance = axios.create({
    baseURL: 'https://localhost:44392/Products'
})

export const GetProducts = async (dispatch) => {
    try {
        // api call
        const { data } = await axiosInstance.get();
        dispatch(ActionCreators.setProducts(data));

    } catch {
        console.log('Error!');
    }
}
