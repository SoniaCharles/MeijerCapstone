import './SignIn.css';
import React from 'react'
import { useNavigate, Link } from 'react-router-dom';
import mperks from './assets/mperks.png'

function SignIn() {
    const navigate = useNavigate();

    const handleNavigation = (path) => {
        navigate(path);
    };

    return (
        <div className="wrapper">
            <div className="sign-in">
                <div className="sign-in-content">
                    <div className="sign-in-header">
                        <img src={mperks} alt="mperks" />
                    </div>
                    <div className="sign-in-body">
                        <h3>mPerks is introducing a new rewards program.</h3>
                        <p>
                            Meijer's mPerks program now offers users an interactive way to engage with their 
                            shopping experience through shopping streaks and milestone badges. Shoppers can maintain a 
                            "shopping streak" by visiting Meijer regularly, such as on a weekly or bi-weekly basis. 
                            As long as they continue shopping consistently, they keep their streak alive, which can 
                            result in earning points or other rewards. Additionally, users can earn digital badges 
                            for reaching specific shopping milestones or completing challenges, such as making a
                            certain number of purchases in a month or buying particular product categories, like fresh 
                            produce or Meijer-brand items. These badges serve as achievements that motivate users to 
                            shop more frequently and diversify their purchases. They may also unlock further exclusive 
                            promotions, creating a gamified shopping experience that keeps customers engaged.
                            <br></br>
                            Another standout feature of the mPerks program is its integration with Meijer’s <Link to='/SimplyGive'>Simply 
                            Give</Link> donation initiative, which supports local nonprofits focused on combating food 
                            insecurity. When users purchase Meijer-branded products, a portion of those sales contributes 
                            to the Simply Give program, which provides funds to local food pantries and organizations 
                            dedicated to feeding the hungry. This means that routine purchases of Meijer-brand items, 
                            like groceries or household essentials, allow customers to make a positive impact on their 
                            communities without any extra effort. By linking loyalty rewards to charitable donations, 
                            Meijer fosters a sense of community connection and enables customers to support meaningful 
                            causes through their everyday shopping choices.
                        </p>
                        <div className="account-options">
                            <div className="create-account-section">
                                <button className="btn create-account" onClick={() => handleNavigation('/CreateAccount')} >
                                    Create Account
                                </button>
                            </div>
                            <div className="login-section">
                                <p>Already have an account?</p>
                                <button className="btn login" onClick={() => handleNavigation('/Login')}>
                                    Login
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default SignIn;
