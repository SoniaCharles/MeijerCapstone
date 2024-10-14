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

function App() {
  const [cartItems, setCartItems] = useState([]); // State for cart items
  const [cartOverlayVisible, setCartOverlayVisible] = useState(false); // State for cart overlay visibility
  const [error, setError] = useState('');


  // Function to toggle cart overlay visibility
  const toggleCartOverlay = () => {
    setCartOverlayVisible(!cartOverlayVisible);
  };
  

  const GetCartItems = async() =>
  {
    try {
      const response = await fetch('http://localhost:5293/cart/GetCartItems', {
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
    {
      console.error('Error getting products quantity', err);
      setError('An error occurred.');
    }
  };

  useEffect(() => {GetCartItems();
  const interval = setInterval(GetCartItems, 2000);
  return() => clearInterval(interval);},[]);
  

  return (
    <Router>
      <Routes>
        {/* DefaultLayout for pages with header and navigation */}
        <Route 
          path="/" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><Home /></DefaultLayout>} 
        />
        <Route 
          path="/AllDepartments" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><AllDepartments /></DefaultLayout>} 
        />
        <Route 
          path="/mPerks" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><MPerks /></DefaultLayout>} 
        />

        {/* Purple Cow Routes */}
        <Route 
          path="/PurpleCow" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><PurpleCow /></DefaultLayout>} 
        />
        <Route 
          path="/PurpleCowTubResults" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><PurpleCowTubResults /></DefaultLayout>} 
        />
        <Route 
          path="/PurpleCowCupResults" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><PurpleCowCupResults /></DefaultLayout>} 
        />
        <Route 
          path="/PurpleCowBarResults" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><PurpleCowBarResults /></DefaultLayout>} 
        />
        <Route 
          path="/PurpleCowConesResults" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><PurpleCowConesResults /></DefaultLayout>} 
        />
        <Route 
          path="/PurpleCowLimitedResults" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><PurpleCowLimitedResults /></DefaultLayout>} 
        />

        {/* Fresh Routes */}
        <Route 
          path="/Fresh" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><Fresh /></DefaultLayout>} 
        />
        <Route 
          path="/Fresh-Deli" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><FreshDeli /></DefaultLayout>} 
        />
        <Route 
          path="/Fresh-Bakery" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><FreshBakery /></DefaultLayout>} 
        />
        <Route 
          path="/Fresh-Snacks" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><FreshSnacks /></DefaultLayout>} 
        />
        <Route 
          path="/Fresh-Produce" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><FreshProduce /></DefaultLayout>} 
        />
        <Route 
          path="/Fresh-Meat" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><FreshMeat /></DefaultLayout>} 
        />

        {/* True Goodness Routes */}
        <Route 
          path="/TrueGoodness" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><TrueGoodness /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessDairy" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><TrueGoodnessDairy /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessFrozen" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><TrueGoodnessFrozen /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessPantry" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><TrueGoodnessPantry /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessProduce" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><TrueGoodnessProduce /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessSnacks" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><TrueGoodnessSnacks /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessPet" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><TrueGoodnessPet /></DefaultLayout>} 
        />

        {/* Frederik's Routes */}
        <Route 
          path="/Frederiks" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><Frederiks /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Deli" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><FrederiksDeli /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Bakery" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><FrederiksBakery /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Pantry" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><FrederiksPantry /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Frozen" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><FrederiksFrozen /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Meat" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><FrederiksMeat /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Seafood" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><FrederiksSeafood /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Dairy" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><FrederiksDairy /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Beverage" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><FrederiksBeverage /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Candy" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><FrederiksCandy /></DefaultLayout>} 
        />

        {/* Meijer Brand Routes */}
        <Route 
          path="/MeijerBrand" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><MeijerBrand /></DefaultLayout>} 
        />
        <Route 
          path="/Meijer-Pantry" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><MeijerPantry /></DefaultLayout>} 
        />
        <Route 
          path="/Meijer-Dairy" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><MeijerDairy /></DefaultLayout>} 
        />
        <Route 
          path="/Meijer-Snacks" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><MeijerSnacks /></DefaultLayout>} 
        />
        <Route 
          path="/Meijer-Frozen" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><MeijerFrozen /></DefaultLayout>} 
        />
        <Route 
          path="/Meijer-Beverage" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><MeijerBeverage /></DefaultLayout>} 
        />

        {/* Simply Give */}
        <Route 
          path="/SimplyGive" 
          element={<DefaultLayout toggleCartOverlay={toggleCartOverlay}><SimplyGive /></DefaultLayout>} 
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
      </Routes>

      {/* Render CartOverlay */}
      {cartOverlayVisible && (
        <CartOverlay 
          cartItems={cartItems} 
          onClose={toggleCartOverlay} 
        />
      )}
    </Router>
  );
}

export default App;