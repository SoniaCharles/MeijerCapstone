import { ActionCreators } from '../app/transactionsReducer';
import axios from 'axios'

const axiosInstance = axios.create({
    baseURL: 'http://localhost:5293/Transactions_Test'
})

export const NewTransaction = async (dispatch, transaction) => {
    try {
        console.log('services/transactions.js:', transaction);

        const { data } = await axiosInstance.post('/', transaction);
        
        console.log("data: ", data);

        dispatch(ActionCreators.NewTransaction(data));

    } catch (error) {
        console.error('Error!', error.response.data);
    }
};

export const GetTransactions = async (dispatch) => {
    try {

        const { data } = await axiosInstance.get('/', {
        });
        

        dispatch(ActionCreators.GetTransactions(data));

    } catch (error) {
        console.error('Error!', error);
    }
};

export const GetNumberOfTransactions = async (dispatch) => {
    try {

        const { data } = await axiosInstance.get('/transactions/count', {
        });
        
        console.log("count : ", data);
        return data;
        dispatch(ActionCreators.GetNumberOfTransactions(data));

    } catch (error) {
        console.error('Error!', error);
    }
};
