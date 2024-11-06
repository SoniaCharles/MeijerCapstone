import { GetProducts } from "../services/products";

const initialState = {
    products: [],
    img_URLs: [],
    product_img_urls: {},
}

export const ActionTypes = {
    SET_PRODUCTS: 'SET_PRODUCTS',
    GET_PRODUCTS_IMG_URL: 'GET_PRODUCTS_IMG_URL',
    SEARCH_PRODUCTS: 'SEARCH_PRODUCTS'
}

export const ActionCreators = {
    setProducts: payload => ({ type : ActionTypes.SET_PRODUCTS, payload}),
    getProductsImgURL: payload => ({ type: ActionTypes.GET_PRODUCTS_IMG_URL, payload}),
    searchProducts: payload => ({ type : ActionTypes.SEARCH_PRODUCTS, payload}),
}

export default (state = initialState, action) => {
    switch(action.type) {
        case ActionTypes.SET_PRODUCTS:
            return { ...state, products: [...action.payload] };
        case ActionTypes.GET_PRODUCTS_IMG_URL:
            return { ...state, product_img_urls: { ...state.product_img_urls, ...action.payload} };
        case ActionTypes.SEARCH_PRODUCTS:
            return { ...state, products: [...action.payload] };        
        default:
            return state;     
    }
}