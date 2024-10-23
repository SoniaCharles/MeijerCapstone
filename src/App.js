import React, { useEffect, useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Home from './Home'
import MPerks from './mPerks'
// Purple Cow
import PurpleCow from './PurpleCow'
import PurpleCowTubResults from './PurpleCowTubResults';
import PurpleCowCupResults from './PurpleCowCupResults';
import PurpleCowBarResults from './PurpleCowBarResults';
import PurpleCowConesResults from './PurpleCowConesResults';
import PurpleCowLimitedResults from './PurpleCowLimitedResults';
// Fresh
import Fresh from './Fresh'
import FreshDeli from './Fresh-Deli';
import FreshBakery from './Fresh-Bakery';
import FreshSnacks from './Fresh-Snacks';
import FreshProduce from './Fresh-Produce';
import FreshMeat from './Fresh-Meat';
// True Goodness
import TrueGoodness from './TrueGoodness'
import TrueGoodnessDairy from './TrueGoodnessDairy';
import TrueGoodnessFrozen from './TrueGoodnessFrozen';
import TrueGoodnessPantry from './TrueGoodnessPantry';
import TrueGoodnessProduce from './TrueGoodnessProduce';
import TrueGoodnessSnacks from './TrueGoodnessSnacks';
import TrueGoodnessPet from './TrueGoodnessPet';
// Frederik's
import Frederiks from './Frederiks'
import FrederiksDeli from './Frederiks-Deli'
import FrederiksBakery from './Frederiks-Bakery'
import FrederiksPantry from './Frederiks-Pantry'
import FrederiksFrozen from './Frederiks-Frozen'
import FrederiksMeat from './Frederiks-Meat'
import FrederiksSeafood from './Frederiks-Seafood'
import FrederiksDairy from './Frederiks-Dairy'
import FrederiksBeverage from './Frederiks-Beverage'
import FrederiksCandy from './Frederiks-Candy'
// Meijer Brand
import MeijerBrand from './MeijerBrand';
import MeijerPantry from './Meijer-Pantry'
import MeijerDairy from './Meijer-Dairy'
import MeijerSnacks from './Meijer-Snacks'
import MeijerFrozen from './Meijer-Frozen'
import MeijerBeverage from './Meijer-Beverage'
import SimplyGive from './SimplyGive'; 
import AllDepartments from './AllDepartments';
import meijer_logo from "./assets/meijer_logo.png"
// Login pages 
import Login from './Login';
import SignInOverlay from './SignInOverlay';
import CreateAccount from './CreateAccount';
// navigation pages
import DefaultLayout from './DefaultLayout';
import AuthLayout from './AuthLayout';
import CartOverlay from './CartOverlay';
import CartPage from './CartPage'
import ForgotPassword from './ForgotPassword'
import OrderConfirmation from './OrderConfirmation';
import ResetPassword from './ResetPassword'


function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOverlayVisible, setCartOverlayVisible] = useState(false); // State for cart overlay visibility
  const [error, setError] = useState('');

  const [userID, setUserID] = useState(null);


  const [signInOverlayVisible, setSignInOverlayVisible] = useState(false); // State for sign in overlay visibility

  
  // Function to toggle cart overlay visibility
  const toggleCartOverlay = () => {
    setCartOverlayVisible(!cartOverlayVisible);
  };
  
  useEffect(() =>
  {
    const storedUser = localStorage.getItem('customerID');
    setUserID(storedUser);

  })
 

  const GetCartItems = async() =>
  {
    const user = localStorage.getItem('customerID');
    console.log("user: ", user);
    
    try {
      const response = await fetch('http://localhost:5293/cart/GetCartItems/' + user, {
          method: 'GET',
          headers: {
              'Content-Type': 'application/json',
          },
      });
      
      const data = await response.json();
      console.log("cart items: ", data);
      if (response.ok) 
      {
        setCartItems(data);
      } 
      else 
      {
        setError(data.message); 
      }
    } 
    catch (err) 
    {
      console.error('Error getting products quantity', err);
      setError('An error occurred.');
    }
  };

  useEffect(() => {
  GetCartItems();
  const interval = setInterval(GetCartItems, 500);
  return() => clearInterval(interval);
  },[]);
  

  // Function to toggle cart overlay visibility
  const toggleSignInOverlay = () => {
    setSignInOverlayVisible(!signInOverlayVisible);
  };

  return (
    <Router>
      <Routes>
        {/* DefaultLayout for pages with header and navigation */}
        <Route 
          path="/" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><Home /></DefaultLayout>} 
        />
        <Route 
          path="/AllDepartments" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><AllDepartments /></DefaultLayout>} 
        />
        <Route 
          path="/mPerks" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><MPerks /></DefaultLayout>} 
        />

        {/* Purple Cow Routes */}
        <Route 
          path="/PurpleCow" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><PurpleCow /></DefaultLayout>} 
        />
        <Route 
          path="/PurpleCowTubResults" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><PurpleCowTubResults /></DefaultLayout>} 
        />
        <Route 
          path="/PurpleCowCupResults" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><PurpleCowCupResults /></DefaultLayout>} 
        />
        <Route 
          path="/PurpleCowBarResults" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><PurpleCowBarResults /></DefaultLayout>} 
        />
        <Route 
          path="/PurpleCowConesResults" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><PurpleCowConesResults /></DefaultLayout>} 
        />
        <Route 
          path="/PurpleCowLimitedResults" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><PurpleCowLimitedResults /></DefaultLayout>} 
        />

        {/* Fresh Routes */}
        <Route 
          path="/Fresh" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><Fresh /></DefaultLayout>} 
        />
        <Route 
          path="/Fresh-Deli" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><FreshDeli /></DefaultLayout>} 
        />
        <Route 
          path="/Fresh-Bakery" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><FreshBakery /></DefaultLayout>} 
        />
        <Route 
          path="/Fresh-Snacks" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><FreshSnacks /></DefaultLayout>} 
        />
        <Route 
          path="/Fresh-Produce" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><FreshProduce /></DefaultLayout>} 
        />
        <Route 
          path="/Fresh-Meat" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><FreshMeat /></DefaultLayout>} 
        />

        {/* True Goodness Routes */}
        <Route 
          path="/TrueGoodness" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><TrueGoodness /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessDairy" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><TrueGoodnessDairy /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessFrozen" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><TrueGoodnessFrozen /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessPantry" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><TrueGoodnessPantry /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessProduce" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><TrueGoodnessProduce /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessSnacks" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><TrueGoodnessSnacks /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessPet" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><TrueGoodnessPet /></DefaultLayout>} 
        />

        {/* Frederik's Routes */}
        <Route 
          path="/Frederiks" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><Frederiks /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Deli" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><FrederiksDeli /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Bakery" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><FrederiksBakery /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Pantry" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><FrederiksPantry /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Frozen" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><FrederiksFrozen /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Meat" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><FrederiksMeat /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Seafood" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><FrederiksSeafood /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Dairy" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><FrederiksDairy /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Beverage" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><FrederiksBeverage /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Candy" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><FrederiksCandy /></DefaultLayout>} 
        />

        {/* Meijer Brand Routes */}
        <Route 
          path="/MeijerBrand" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><MeijerBrand /></DefaultLayout>} 
        />
        <Route 
          path="/Meijer-Pantry" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><MeijerPantry /></DefaultLayout>} 
        />
        <Route 
          path="/Meijer-Dairy" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><MeijerDairy /></DefaultLayout>} 
        />
        <Route 
          path="/Meijer-Snacks" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><MeijerSnacks /></DefaultLayout>} 
        />
        <Route 
          path="/Meijer-Frozen" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><MeijerFrozen /></DefaultLayout>} 
        />
        <Route 
          path="/Meijer-Beverage" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><MeijerBeverage /></DefaultLayout>} 
        />

        {/* Simply Give */}
        <Route 
          path="/SimplyGive" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay}><SimplyGive /></DefaultLayout>} 
        />

        { /* Order Confirmation Page */ }
        <Route 
          path="/OrderConfirmation" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} ><OrderConfirmation /></DefaultLayout>} 
        />  

        { /* Cart Page */ }
        <Route 
          path="/CartPage" 
          element={<DefaultLayout ><CartPage /></DefaultLayout>} 
        />

        { /* Cart Page */ }
        <Route 
          path="/CartPage" 
          element={<DefaultLayout ><CartPage /></DefaultLayout>} 
        />

        

        {/* AuthLayout for login-related pages */}
        <Route 
          path="/Login" 
          element={<AuthLayout><Login /></AuthLayout>} 
        />
        <Route 
          path="/SignInOverlay" 
          element={<AuthLayout><SignInOverlay /></AuthLayout>} 
        />
        <Route 
          path="/CreateAccount" 
          element={<AuthLayout><CreateAccount /></AuthLayout>} 
        />
        <Route 
          path="/ForgotPassword" 
          element={<AuthLayout><ForgotPassword /></AuthLayout>} 
        />
        <Route 
          path="/ResetPassword" 
          element={<AuthLayout><ResetPassword /></AuthLayout>} 
        />
      </Routes>

      {/* Render CartOverlay */}
      {cartOverlayVisible && (
        <CartOverlay 
          cartItems={cartItems} 
          userID = {userID}
          onClose={toggleCartOverlay} 
        />
      )}

        {signInOverlayVisible && (
        <SignInOverlay 
          onClose={toggleSignInOverlay} 
        />
      )}
    </Router>
  );
}

export default App;