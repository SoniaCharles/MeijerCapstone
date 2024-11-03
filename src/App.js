import React, { useEffect, useState } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Home from './Home'
import MPerks from './mPerks'
import SearchResults from './components/SearchResults';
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
import SignIn from './SignIn';
import CreateAccount from './CreateAccount';
// navigation pages
import DefaultLayout from './DefaultLayout';
import AuthLayout from './AuthLayout';
import CartOverlay from './CartOverlay';
import CartPage from './CartPage'
import ForgotPassword from './ForgotPassword'
import OrderConfirmation from './OrderConfirmation';
import OrderHistory from './OrderHistory';
import OrderPage from './OrderPage';
import ResetPassword from './ResetPassword'
// pick up pages
import PickUpOverlay from './PickUpOverlay';
import store from './app/store';
import { Provider } from 'react-redux';

import {CartSetter} from './services/CartItem'
function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOverlayVisible, setCartOverlayVisible] = useState(false); // State for cart overlay visibility
  const [error, setError] = useState('');

  const [userID, setUserID] = useState(null);



  const [signInOverlayVisible, setSignInOverlayVisible] = useState(false); // State for sign in overlay visibility
  const [pickUpOverlayVisible, setPickUpOverlayVisible] = useState(false); // State for pick up overlay visibility
  //const [searchTerm, setSearchTerm] = useState(''); // State for search term
  //const [filteredResults, setFilteredResults] = useState([]); // State for search results


  // Function to toggle cart overlay visibility
  const toggleCartOverlay = () => {
    setCartOverlayVisible(!cartOverlayVisible);
  };

  // Function to toggle pick up overlay visibility
  const togglePickUpOverlay = () => {
    setPickUpOverlayVisible(!pickUpOverlayVisible);
  };
  

  useEffect(() =>
  {
    const storedUser = localStorage.getItem('customerID');
    if (storedUser)
    {
      console.log("storeduser app.js:", storedUser);
      setUserID(storedUser);
    }
      
  })

  // set cart Items everytime a product is added, removed, decreased, increased, or clear cart. 
  useEffect(() =>
  {
    CartSetter(setCartItems);

  }, [])


  const GetCartItems = async() =>
  {
<<<<<<< HEAD
    try {
      const response = await fetch('https://mperks-simplygive24-backend-atekbqh6gwdkgffj.eastus2-01.azurewebsites.net/cart/GetCartItems', {
          method: 'GET',
          headers: {
              'Content-Type': 'application/json',
          },
      });
      
      const data = await response.json();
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
=======
    const user = localStorage.getItem('customerID');
    console.log("user: ", user);
    if (user)
>>>>>>> main
    {
      try {
        const response = await fetch('http://localhost:5293/cart/GetCartItems/' + user, {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        });
        
        const data = await response.json();
        console.log("data: ",data );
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

    }

    
  };

  useEffect(() => {GetCartItems();},[]);
  

  // Function to toggle cart overlay visibility
  const toggleSignInOverlay = () => {
    setSignInOverlayVisible(!signInOverlayVisible);
  };

  return (
    <Provider store={store}>    
      <Router>
        <Routes>
          {/* DefaultLayout for pages with header and navigation */}
          <Route 
            path="/" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><Home /></DefaultLayout>} 
          />
          <Route 
            path="/AllDepartments" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><AllDepartments /></DefaultLayout>} 
          />
          <Route 
            path="/mPerks" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><MPerks /></DefaultLayout>} 
          />

          {/* Purple Cow Routes */}
          <Route 
            path="/PurpleCow" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><PurpleCow /></DefaultLayout>} 
          />
          <Route 
            path="/PurpleCowTubResults" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><PurpleCowTubResults /></DefaultLayout>} 
          />
          <Route 
            path="/PurpleCowCupResults" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><PurpleCowCupResults /></DefaultLayout>} 
          />
          <Route 
            path="/PurpleCowBarResults" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><PurpleCowBarResults /></DefaultLayout>} 
          />
          <Route 
            path="/PurpleCowConesResults" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><PurpleCowConesResults /></DefaultLayout>} 
          />
          <Route 
            path="/PurpleCowLimitedResults" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><PurpleCowLimitedResults /></DefaultLayout>} 
          />

          {/* Fresh Routes */}
          <Route 
            path="/Fresh" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><Fresh /></DefaultLayout>} 
          />
          <Route 
            path="/Fresh-Deli" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><FreshDeli /></DefaultLayout>} 
          />
          <Route 
            path="/Fresh-Bakery" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><FreshBakery /></DefaultLayout>} 
          />
          <Route 
            path="/Fresh-Snacks" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><FreshSnacks /></DefaultLayout>} 
          />
          <Route 
            path="/Fresh-Produce" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><FreshProduce /></DefaultLayout>} 
          />
          <Route 
            path="/Fresh-Meat" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><FreshMeat /></DefaultLayout>} 
          />

          {/* True Goodness Routes */}
          <Route 
            path="/TrueGoodness" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><TrueGoodness /></DefaultLayout>} 
          />
          <Route 
            path="/TrueGoodnessDairy" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><TrueGoodnessDairy /></DefaultLayout>} 
          />
          <Route 
            path="/TrueGoodnessFrozen" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><TrueGoodnessFrozen /></DefaultLayout>} 
          />
          <Route 
            path="/TrueGoodnessPantry" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><TrueGoodnessPantry /></DefaultLayout>} 
          />
          <Route 
            path="/TrueGoodnessProduce" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><TrueGoodnessProduce /></DefaultLayout>} 
          />
          <Route 
            path="/TrueGoodnessSnacks" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><TrueGoodnessSnacks /></DefaultLayout>} 
          />
          <Route 
            path="/TrueGoodnessPet" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><TrueGoodnessPet /></DefaultLayout>} 
          />

          {/* Frederik's Routes */}
          <Route 
            path="/Frederiks" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><Frederiks /></DefaultLayout>} 
          />
          <Route 
            path="/Frederiks-Deli" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><FrederiksDeli /></DefaultLayout>} 
          />
          <Route 
            path="/Frederiks-Bakery" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><FrederiksBakery /></DefaultLayout>} 
          />
          <Route 
            path="/Frederiks-Pantry" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><FrederiksPantry /></DefaultLayout>} 
          />
          <Route 
            path="/Frederiks-Frozen" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><FrederiksFrozen /></DefaultLayout>} 
          />
          <Route 
            path="/Frederiks-Meat" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><FrederiksMeat /></DefaultLayout>} 
          />
          <Route 
            path="/Frederiks-Seafood" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><FrederiksSeafood /></DefaultLayout>} 
          />
          <Route 
            path="/Frederiks-Dairy" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><FrederiksDairy /></DefaultLayout>} 
          />
          <Route 
            path="/Frederiks-Beverage" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><FrederiksBeverage /></DefaultLayout>} 
          />
          <Route 
            path="/Frederiks-Candy" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><FrederiksCandy /></DefaultLayout>} 
          />

          {/* Meijer Brand Routes */}
          <Route 
            path="/MeijerBrand" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><MeijerBrand /></DefaultLayout>} 
          />
          <Route 
            path="/Meijer-Pantry" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><MeijerPantry /></DefaultLayout>} 
          />
          <Route 
            path="/Meijer-Dairy" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><MeijerDairy /></DefaultLayout>} 
          />
          <Route 
            path="/Meijer-Snacks" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><MeijerSnacks /></DefaultLayout>} 
          />
          <Route 
            path="/Meijer-Frozen" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><MeijerFrozen /></DefaultLayout>} 
          />
          <Route 
            path="/Meijer-Beverage" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><MeijerBeverage /></DefaultLayout>} 
          />

          {/* Simply Give */}
          <Route 
            path="/SimplyGive" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><SimplyGive /></DefaultLayout>} 
          />

          { /* Order Confirmation Page */ }
          <Route 
            path="/OrderConfirmation" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} ><OrderConfirmation /></DefaultLayout>} 
          />

          { /* Order History Page */ }
          <Route 
            path="/OrderHistory" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} ><OrderHistory /></DefaultLayout>} 
          />

          { /* Order Page */ }
          <Route 
            path="/OrderPage" 
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} ><OrderPage /></DefaultLayout>} 
          />    

          { /* Cart Page */ }
          <Route 
            path="/CartPage" 
            element={<DefaultLayout toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><CartPage /></DefaultLayout>} 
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
            path="/SignIn" 
            element={<AuthLayout><SignIn /></AuthLayout>} 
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
          <Route 
            path="/searchResults"
            element={<DefaultLayout toggleCartOverlay={toggleCartOverlay} toggleSignInOverlay={toggleSignInOverlay} togglePickUpOverlay={togglePickUpOverlay}><SearchResults /></DefaultLayout>} 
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

        {pickUpOverlayVisible && (
          <PickUpOverlay 
            onClose={togglePickUpOverlay} 
          />
        )}
        
      </Router>
    </Provider>
  );
}

export default App;