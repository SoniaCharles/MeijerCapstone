
export const BadgeEarned = async (userID, Badges) => {
    console.log("badges :", Badges);
    try {
        const response = await fetch('http://localhost:5293/cart/badge/' + userID, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({Badges}),
        });
        const data = await response.text();
    } catch (err) {
        console.error('Error adding the badges', err);
    }
};