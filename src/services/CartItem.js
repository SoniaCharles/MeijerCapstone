
let setCartItems = () => {};


let cartItems = [];


export const fetchcartItems = (items) =>
{
    cartItems = items;
    setCartItems(items);
}


export const CartSetter = (setter) =>
{
    setCartItems = setter;
};


