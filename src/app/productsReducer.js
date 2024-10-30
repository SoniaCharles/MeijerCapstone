import { GetProducts } from "../services/products";

const initialState = {
    products: [],
    img_URLs: [],
}

export const ActionTypes = {
    SET_PRODUCTS: 'SET_PRODUCTS',
    GET_PRODUCTS_IMG_URL: 'GET_PRODUCTS_IMG_URL',
}

export const ActionCreators = {
    setProducts: payload => ({ type : ActionTypes.SET_PRODUCTS, payload}),
    getProductsImgURL: payload => ({ type: ActionTypes.GET_PRODUCTS_IMG_URL, payload}),
}

export default (state = initialState, action) => {
    switch(action.type) {
        case ActionTypes.SET_PRODUCTS:
            return { ...state, products: [...action.payload] };
        case ActionTypes.GET_PRODUCTS_IMG_URL:
            return { ...state, img_URLs: [...action.payload] };    
        default:
            return state;     
    }
}