import './CreateAccount.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import React from 'react';
import meijer_logo from './assets/meijer_logo.png';
import Swal from 'sweetalert2';

function CreateAccount() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [birthdate, setBirthdate] = useState('');
    const [streetName, setStreetName] = useState('');
    const [city, setCity] = useState('');
    const [zipCode, setZipCode] = useState('');
    const [state, setState] = useState('');
    const [currentStep, setCurrentStep] = useState(1);

    const [passwordCriteria, setPasswordCriteria] = useState({
        length: false,
        hasUppercase: false,
        hasLowercase: false,
        hasNumber: false,
        hasSymbol: false,
        passwordsMatch: false
    });

    const navigate = useNavigate();

    const handlePasswordChange = (value) => {
        setPassword(value);
        setPasswordCriteria((prevCriteria) => ({
            ...prevCriteria,
            length: value.length >= 12,
            hasUppercase: /[A-Z]/.test(value),
            hasLowercase: /[a-z]/.test(value),
            hasNumber: /\d/.test(value),
            hasSymbol: /[!@#$%^&*(),.?":{}|<>]/.test(value),
            passwordsMatch: value === confirmPassword
        }));
    };

    const handleConfirmPasswordChange = (value) => {
        setConfirmPassword(value);
        setPasswordCriteria((prevCriteria) => ({
            ...prevCriteria,
            passwordsMatch: password === value
        }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        const userData = {
            firstName,
            lastName,
            email,
            phone1: phoneNumber,
            password,
            birthdate,
            Street_Name: streetName,
            City: city,
            Zip_Code: zipCode,
            State: state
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
                }).then(() => navigate('/Login'))

                navigate('/Login');  // Redirect to mPerks page on successful account creation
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

    const nextStep = () => {
        if (validateStep1()) {
            setCurrentStep(currentStep + 1);
        } else {
            Swal.fire({
                title: 'Incomplete Form',
                text: 'Please fill out all required fields and meet the password requirements before proceeding.',
                icon: 'warning',
                confirmButtonText: 'OK',
            });
        }
    };    

    // Function to move to the previous step
    const previousStep = () => {
        setCurrentStep(currentStep - 1);
    };

    const validateStep1 = () => {
        // Check if all required fields in Step 1 are filled
        return (
            firstName.trim() !== '' &&
            lastName.trim() !== '' &&
            birthdate.trim() !== '' &&
            email.trim() !== '' &&
            phoneNumber.trim() !== '' &&
            password.trim() !== '' &&
            confirmPassword.trim() !== '' &&
            Object.values(passwordCriteria).every(Boolean)
        );
    };

    return (
        <div className="create-account-container">
            <img src={meijer_logo} alt="meijer logo" />
            <h2>Create Account</h2>
            <form onSubmit={handleSubmit}>
                {currentStep === 1 && (
                    <div className="flex-wrapper">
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
                            <label>Set a Password</label>
                            <input
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => handlePasswordChange(e.target.value)}
                                required
                            />
                        </div>
                        <div className="create-account-input-group">
                            <label>Re-enter Password</label>
                            <input
                                type="password"
                                placeholder="Re-enter your password"
                                value={confirmPassword}
                                onChange={(e) => handleConfirmPasswordChange(e.target.value)}
                                required
                            />
                        </div>
                        <div className="password-criteria">
                            <p>Password Requirements:</p>
                            <p className={passwordCriteria.length ? 'valid' : 'invalid'}> At least 12 characters</p>
                            <p className={passwordCriteria.hasUppercase ? 'valid' : 'invalid'}> At least one uppercase letter</p>
                            <p className={passwordCriteria.hasLowercase ? 'valid' : 'invalid'}> At least one lowercase letter</p>
                            <p className={passwordCriteria.hasNumber ? 'valid' : 'invalid'}> At least one number</p>
                            <p className={passwordCriteria.hasSymbol ? 'valid' : 'invalid'}> At least one symbol</p>
                            <p className={passwordCriteria.passwordsMatch ? 'valid' : 'invalid'}> Passwords match</p>
                        </div>
                        <button type="button" onClick={nextStep}>Next</button>
                    </div>
                )}

                {currentStep === 2 && (
                    <div className="flex-wrapper">
                        <div className="create-account-input-group">
                            <label>Street Address</label>
                            <input
                                type="text"
                                placeholder="Street Address"
                                value={streetName}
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
                                value={zipCode}
                                onChange={(e) => setZipCode(e.target.value)}
                                required
                            />
                        </div>
                        <div className="create-account-input-group">
                            <label>State</label>
                            <input
                                type="text"
                                placeholder="State"
                                value={state}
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
