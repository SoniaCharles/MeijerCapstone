import { ActionCreators } from '../app/productsReducer';
import axios from 'axios'

const axiosInstance = axios.create({
    baseURL: 'http://localhost:5293/Products'
})

export const GetProducts = async (dispatch, brand = undefined, category = undefined, sort) => {
    try {
        // Prepare params
        const params = {
            
        };

        if (brand) {
            params.brand = brand;
        }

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

export const GetProductsImgURL = async (dispatch, products) => {
    try {


        console.log(products);

        const { data } = await axiosInstance.get('/urls', {
            params: { 
                products: products
            },
            paramsSerializer: {
                serialize: params => {
                  return params.products
                    .map(product => `products=${encodeURIComponent(product.trim())}`)
                    .join('&');
                }
              }
        });

        console.log('Fetched Image URls:', data);

        dispatch(ActionCreators.getProductsImgURL(data));
    } catch (error) {
        console.error('Error!', error);
    }
}


