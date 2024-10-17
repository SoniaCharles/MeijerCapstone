const initialState = {
    cart: [],
}

export const ActionTypes = {
    SET_CART: 'SET_CART',
}

export const ActionCreators = {
    setCart: payload => ({ type : ActionTypes.SET_CART, payload}),
}

export default (state = initialState, action) => {
    switch(action.type) {
        case ActionTypes.SET_CART:
            return { ...state, cart: [...action.payload] };
        default:
            return state;     
    }
}