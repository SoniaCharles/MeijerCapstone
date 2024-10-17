import { ActionCreators } from '../app/transactionsReducer';
import axios from 'axios'

const axiosInstance = axios.create({
    baseURL: 'http://localhost:5293/Transactions_Test'
})

export const CreateTransaction = async (dispatch, transaction) => {
    try {
        const { data } = await axiosInstance.post('', transaction);
        

        dispatch(ActionCreators.createTransaction(transaction));

    } catch (error) {
        console.error('Error!', error);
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

        const { data } = await axiosInstance.get('/', {
        });
        

        dispatch(ActionCreators.GetTransactions(data));

    } catch (error) {
        console.error('Error!', error);
    }
};
