export const AddBadges = async (dispatch, userID) => {
    try {
        const response = await fetch('/ClearCart/' + userID, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        const data = await response.text();
        if(response.ok)
        {
            fetchcartItems([]);
        }
    } catch (err) {
        console.error('Error clearing the cart', err);
    }
};