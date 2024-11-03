import React, { useState } from 'react';
import './AddToCartButton.css';

import { fetchcartItems } from '../services/CartItem';

function AddToCartButton({ id, userId }) {
    const [error, setError] = useState('');
    const [description, setDescription] = useState('Add to cart'); // State to manage the button description
    const [added, setAdded] = useState(false); // State to manage if the item is added for style changes

    const AddProductToCart = async () => {
        console.log("Adding items with id: ", id);

        if (userId) {
            try {
                const response = await fetch('http://localhost:5293/cart/AddProduct/' + id + '/' + userId, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                });

                const data = await response.json();
                console.log('Adding product response: ', data);

                if (!response.ok) {
                    setError(data.message);
                } else {
                    fetchcartItems(data);
                    
                    // Update the description and set the item as added
                    setDescription('Added to cart');
                    setAdded(true);

                    // Optionally reset the description after 2 seconds
                    setTimeout(() => {
                        setDescription('Add to cart');
                        setAdded(false);
                    }, 2000); // Reset after 2 seconds
                }
            } catch (err) {
                console.error('Error Adding product to Cart:', err);
                setError('An error occurred.');
            }
        }
    };

    return (
        <button className={`circle-button ${added ? 'added' : ''}`} onClick={AddProductToCart}>
            +
            <div className="cart-button-description">{description}</div>
        </button>
    );
};

export default AddToCartButton;
