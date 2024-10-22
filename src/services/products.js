import { ActionCreators } from '../app/productsReducer';
import axios from 'axios'

const axiosInstance = axios.create({
    baseURL: 'https://mperks-simplygive24-backend-atekbqh6gwdkgffj.eastus2-01.azurewebsites.net/Products'
})

export const GetProducts = async (dispatch, brand, category = undefined, sort) => {
    try {
        // Prepare params
        const params = {
            brand: brand,
        };

        // Only add category if it has a valid value
        if (category) {
            params.category = category;
        }
        // Only add category if it has a valid value
        if (sort) {
            params.sort = sort;
        }
        // api call

        console.log(params);

        const { data } = await axiosInstance.get('/', {
            params: params,
        });

        dispatch(ActionCreators.setProducts(data));

    } catch (error) {
        console.error('Error!', error);
    }
};


