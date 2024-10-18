const initialState = {
    cart: [],
}

export const ActionTypes = {
    SET_CART: 'SET_CART',
    CLEAR_CART: 'CLEAR_CART'
}

export const ActionCreators = {
    setCart: payload => ({ type : ActionTypes.SET_CART, payload}),
    clearCart: payload => ({ type: ActionTypes.CLEAR_CART, payload }),
}

export default (state = initialState, action) => {
    switch(action.type) {
        case ActionTypes.SET_CART:
            return { ...state, cart: [...action.payload] };
        case ActionTypes.CLEAR_CART:
            var items = state.cart;
            return { ...state, items: [...items] };    
        default:
            return state;     
    }
}