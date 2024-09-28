import React from 'react';


const AddToCartButton = () => {

    const buttonStyle = {
        backgroundColor: '#0071bc', /* Blue background */
        borderStyle: 'solid',
        borderColor: 'white',
        borderWidth: '4px',
        color: 'white',
        fontSize: '24px',
        height: '60px',   /* Adjust size as necessary */
        width: '60px',    /* Adjust size as necessary */
        borderRadius: '50%',  /* Makes the button circular */
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0px 4px 10px rgba(0, 0, 0, 0.1)', /* Adds subtle shadow */
        cursor: 'pointer',
        position: 'relative',
        marginLeft: 'auto',
        
    }
  
    return (
        <button style={buttonStyle} className="circle-button">
        +
        </button>
    );
};

export default AddToCartButton;
