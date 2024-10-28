import { GetNumberOfTransactions, GetTransactions } from "../services/transactions";

const initialState = {
    transactions: [],
    number_of_transactions: 0,
    currentTransaction: null,
}

export const ActionTypes = {
    NEW_TRANSACTION: 'NEW_TRANSACTION',
    GET_TRANSACTIONS: 'GET_TRANSACTIONS',
    GET_TRANSACTION: 'GET_TRANSACTION',
    GETNUMBEROF_TRANSACTIONS: 'GETNUMBEROF_TRANSACTIONS',
    GET_CUSTOMERS_TRANSACTIONS: 'GET_CUSOTMERS_TRANSACTIONS',
}

export const ActionCreators = {
    NewTransaction: payload => ({ type : ActionTypes.NEW_TRANSACTION, payload}),
    GetTransactions: payload => ({ type : ActionTypes.GET_TRANSACTIONS, payload}),
    GetTransaction: payload => ({ type : ActionTypes.GET_TRANSACTION, payload}),
    GetNumberOfTransactions: payload => ({ type : ActionTypes.GETNUMBEROF_TRANSACTIONS, payload}),
    GetCustomersTransactions: payload => ({ type : ActionTypes.GET_CUSTOMERS_TRANSACTIONS, payload}),
}

export default (state = initialState, action) => {
    switch(action.type) {
        case ActionTypes.NEW_TRANSACTION:
            return { ...state, transactions: [action.payload, ...state.transactions] };
        case ActionTypes.GET_TRANSACTIONS:
            return { ...state, transactions: [...action.payload] };
        case ActionTypes.GET_TRANSACTION:
            return { ...state, currentTransaction: action.payload };    
        case ActionTypes.GETNUMBEROF_TRANSACTIONS:
<<<<<<< HEAD
            return { ...state, number_of_transactions: action.payload };        
=======
            return { ...state, number_of_transactions: [...action.payload] };
        case ActionTypes.GET_CUSTOMERS_TRANSACTIONS:
            return { ...state, transactions: [...action.payload] };            
>>>>>>> 1a0f7ccf022a88e15eefe650bc3ca018862c80e5
        default:
            return state;     
    }
}