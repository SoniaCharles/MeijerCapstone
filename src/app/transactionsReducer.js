const initialState = {
    transactions: [],
}

export const ActionTypes = {
    SET_TRANSACTIONS: 'SET_TRANSACTIONS',
}

export const ActionCreators = {
    setTransactions: payload => ({ type : ActionTypes.SET_PRODUCTS, payload}),
}

export default (state = initialState, action) => {
    switch(action.type) {
        case ActionTypes.SET_PRODUCTS:
            return { ...state, products: [...action.payload] };
        default:
            return state;     
    }
}