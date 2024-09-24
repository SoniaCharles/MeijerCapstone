import { ActionCreators } from '../app/productsReducer';

export const GetProducts = async (dispatch) => {
    try {
        // api call
        const products = [
            {id: 1, brand: "Frederiks", item_name: "original kettle chips", upc: 1434254, retail_price: 1.99, description: "yummy kettle cooked potato chips!", 
                img_url: "https://www.meijer.com/content/dam/meijer/product/0713/73/3467/56/0713733467568_0_A1C1_0600.jpg"},
            {id: 2, brand: "Frederiks", item_name: "bbq kettle chips", upc: 1434255, retail_price: 1.99, description: "yummy kettle cooked  bbq potato chips!", 
                img_url: "https://www.meijer.com/content/dam/meijer/product/0713/73/3467/56/0713733467568_0_A1C1_0600.jpg"},
            {id: 3, brand: "Golden Frederiks", item_name: "golden kettle chips", upc: 1434256, retail_price: 101.99, description: "yummy kettle cooked gold plated potato chips!", 
                img_url: "https://www.meijer.com/content/dam/meijer/product/0713/73/3467/56/0713733467568_0_A1C1_0600.jpg"}        
        ];

        dispatch(ActionCreators.setProducts(products));

    } catch {
        console.log('Error!');
    }
}