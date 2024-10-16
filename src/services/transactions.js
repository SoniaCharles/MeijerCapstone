import { ActionCreators } from '../app/productsReducer';
import axios from 'axios'

const axiosInstance = axios.create({
    baseURL: 'http://localhost:5293/Transactions_Test'
})

export const CreateTransaction = async (dispatch) => {
    try {
        

        dispatch(ActionCreators.setProducts(data));

    } catch (error) {
        console.error('Error!', error);
    }
};
