import './CreateAccount.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate for redirection
import React from 'react';
import meijer_logo from './assets/meijer_logo.png';
import Swal from 'sweetalert2';

function CreateAccount() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [password, setPassword] = useState('');
    const [birthdate, setBirthdate] = useState('');
    const [streetName, setStreetName] = useState(''); // Updated to Street_Name
    const [city, setCity] = useState('');             // No change needed
    const [zipCode, setZipCode] = useState('');       // Updated to Zip_Code
    const [state, setState] = useState('');           // No change needed
    const [currentStep, setCurrentStep] = useState(1); // State to track current form step

    const navigate = useNavigate();  // Initialize navigate for redirection

    const handleSubmit = async (event) => {
        event.preventDefault(); // Prevent the default form submission

        const userData = {
            firstName,
            lastName,
            email,
            phone1: phoneNumber, // Updated to match backend's property name
            password,
            birthdate,            // Correct property to match backend API
            Street_Name: streetName,  // Updated to match backend field
            City: city,               // Updated to match backend field
            Zip_Code: zipCode,         // Updated to match backend field
            State: state               // Updated to match backend field
        };

        try {
            const response = await fetch('http://localhost:5293/api/CreateAccount', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(userData),
            });

            const data = await response.json();

            if (response.ok) { // Check if response is OK (status code 200-299)
                Swal.fire({
                    title: 'Success!',
                    text: 'Account created successfully!',
                    icon: 'success',
                    confirmButtonText: 'OK',
                }).then(() => navigate('/Login'));  // Redirect to mPerks page on successful account creation
            } else {
                // Handle error based on the response status and error message
                if (response.status === 409) { // Email conflict error
                    Swal.fire({
                        title: 'Error',
                        text: 'Email is already in use.',
                        icon: 'error',
                        confirmButtonText: 'OK',
                    });
                } else {
                    Swal.fire({
                        title: 'Error',
                        text: `Error creating account: ${data.message}`,
                        icon: 'error',
                        confirmButtonText: 'OK',
                    });
                }
            }
        } catch (error) {
            console.error('Error:', error);
            Swal.fire({
                title: 'Error',
                text: 'Error creating account. Please try again later.',
                icon: 'error',
                confirmButtonText: 'OK',
            });
        }
    };

    // Function to move to the next step
    const nextStep = () => {
        setCurrentStep(currentStep + 1);
    };

    // Function to move to the previous step
    const previousStep = () => {
        setCurrentStep(currentStep - 1);
    };

    return (
        <div className="create-account-container">
            <img src={meijer_logo} alt="meijer logo" />
            <h2>Create Account</h2>
            <form onSubmit={handleSubmit}>
                {currentStep === 1 && (
                    <div>
                        <div className="create-account-input-group">
                            <label>First Name</label>
                            <input
                                type="text"
                                placeholder="First Name"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="create-account-input-group">
                            <label>Last Name</label>
                            <input
                                type="text"
                                placeholder="Last Name"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="create-account-input-group">
                            <label>Date of Birth</label>
                            <input
                                type="date"
                                value={birthdate}
                                onChange={(e) => setBirthdate(e.target.value)}
                                required
                            />
                        </div>
                        <div className="create-account-input-group">
                            <label>Email</label>
                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="create-account-input-group">
                            <label>Phone Number</label>
                            <input
                                type="text"
                                placeholder="Enter your phone number"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                required
                            />
                        </div>
                        <div className="create-account-input-group">
                            <label>Set a password</label>
                            <input
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button type="button" onClick={nextStep}>Next</button>
                    </div>
                )}

                {currentStep === 2 && (
                    <div>
                        <div className="create-account-input-group">
                            <label>Street Address</label>
                            <input
                                type="text"
                                placeholder="Street Address"
                                value={streetName} // Updated to match backend's Street_Name
                                onChange={(e) => setStreetName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="create-account-input-group">
                            <label>City</label>
                            <input
                                type="text"
                                placeholder="City"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                required
                            />
                        </div>
                        <div className="create-account-input-group">
                            <label>Zip Code</label>
                            <input
                                type="text"
                                placeholder="Zip Code"
                                value={zipCode} // Updated to match backend's Zip_Code
                                onChange={(e) => setZipCode(e.target.value)}
                                required
                            />
                        </div>
                        <div className="create-account-input-group">
                            <label>State</label>
                            <input
                                type="text"
                                placeholder="State"
                                value={state} // Updated to match backend's State
                                onChange={(e) => setState(e.target.value)}
                                required
                            />
                        </div>
                        <button type="button" onClick={previousStep}>Back</button>
                        <button type="submit">Submit</button>
                    </div>
                )}
            </form>
        </div>
    );
}

export default CreateAccount;
