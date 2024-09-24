const initialState = {
    products: [],
}

export const ActionTypes = {
    SET_PRODUCTS: 'SET_PRODUCTS',
}

export const ActionCreators = {
    setProducts: payload => ({ type : ActionTypes.SET_PRODUCTS, payload}),
}

export default (state = initialState, action) => {
    switch(action.type) {
        case ActionTypes.SET_PRODUCTS:
            return { ...state, products: [...action.payload] };
        default:
            return state;     
    }
}