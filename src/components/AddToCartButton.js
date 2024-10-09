import React from 'react';


const AddToCartButton = ({item}) => {

    const AddProductToCart = async () =>
    {
        
    }

    const buttonStyle = {
        backgroundColor: '#0c60a5', /* Blue background */
        borderStyle: 'solid',
        borderColor: 'white',
        borderWidth: '5px',
        color: 'white',
        fontSize: '24px',
        height: '50px',   /* Adjust size as necessary */
        width: '50px',    /* Adjust size as necessary */
        borderRadius: '50%',  /* Makes the button circular */
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)', /* Adds subtle shadow */
        cursor: 'pointer',
        lineHeight: '0',  /* This ensures the text doesn't add extra space */
        padding: '0',
        marginLeft: 'auto',
        marginRight: '10px',
        marginBottom: '25px',
        
    }

    return (
        <button style={buttonStyle} className="circle-button" onClick={AddProductToCart}>
        +
        </button>
    );
};

export default AddToCartButton;
