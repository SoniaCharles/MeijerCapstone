import { ActionCreators } from '../app/productsReducer';
import axios from 'axios'

const axiosInstance = axios.create({
    baseURL: 'https://localhost:44392/Products'
})

export const GetProducts = async (dispatch, brand, category) => {
    console.log(typeof brand,typeof category);
    try {
        // api call
        const { data } = await axiosInstance.get('/', {
            params: {
                brand: brand,
                category: category,

            }
        }).catch(error => {
            console.error(error);
        });
        dispatch(ActionCreators.setProducts(data));

    } catch {
        console.log('Error!');
    }
}
