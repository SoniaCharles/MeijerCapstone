
let setCartItems = () => {};
let setmPerksPoints = () => {};

let cartItems = [];

let mPerkspoints = 0;

export const fetchcartItems = (items, points ) =>
{
    cartItems = items;
    setCartItems(items);
}


export const CartSetter = (setter) =>
{
    setCartItems = setter;
};


export const fetchmPerks = (points) =>
{
    mPerkspoints = points;
    setmPerksPoints(points);
}

export const mPerksSetter = (setter) =>
{
    setmPerksPoints = setter;
};

