import React from 'react';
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

function App() {
  return (
    <Router>
      <Routes>
        {/* DefaultLayout for pages with header and navigation */}
        <Route 
          path="/" 
          element={<DefaultLayout><Home /></DefaultLayout>} 
        />
        <Route 
          path="/AllDepartments" 
          element={<DefaultLayout><AllDepartments /></DefaultLayout>} 
        />

        <Route 
          path="/mPerks" 
          element={<DefaultLayout><MPerks /></DefaultLayout>} 
        />

        {/* Purple Cow Routes */}
        <Route 
          path="/PurpleCow" 
          element={<DefaultLayout><PurpleCow /></DefaultLayout>} 
        />
        <Route 
          path="/PurpleCowTubResults" 
          element={<DefaultLayout><PurpleCowTubResults /></DefaultLayout>} 
        />
        <Route 
          path="/PurpleCowCupResults" 
          element={<DefaultLayout><PurpleCowCupResults /></DefaultLayout>} 
        />
        <Route 
          path="/PurpleCowBarResults" 
          element={<DefaultLayout><PurpleCowBarResults /></DefaultLayout>} 
        />
        <Route 
          path="/PurpleCowConesResults" 
          element={<DefaultLayout><PurpleCowConesResults /></DefaultLayout>} 
        />
        <Route 
          path="/PurpleCowLimitedResults" 
          element={<DefaultLayout><PurpleCowLimitedResults /></DefaultLayout>} 
        />

        {/* Fresh Routes */}
        <Route 
          path="/Fresh" 
          element={<DefaultLayout><Fresh /></DefaultLayout>} 
        />
        <Route 
          path="/Fresh-Deli" 
          element={<DefaultLayout><FreshDeli /></DefaultLayout>} 
        />
        <Route 
          path="/Fresh-Bakery" 
          element={<DefaultLayout><FreshBakery /></DefaultLayout>} 
        />
        <Route 
          path="/Fresh-Snacks" 
          element={<DefaultLayout><FreshSnacks /></DefaultLayout>} 
        />
        <Route 
          path="/Fresh-Produce" 
          element={<DefaultLayout><FreshProduce /></DefaultLayout>} 
        />
        <Route 
          path="/Fresh-Meat" 
          element={<DefaultLayout><FreshMeat /></DefaultLayout>} 
        />

        {/* True Goodness Routes */}
        <Route 
          path="/TrueGoodness" 
          element={<DefaultLayout><TrueGoodness /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessDairy" 
          element={<DefaultLayout><TrueGoodnessDairy /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessFrozen" 
          element={<DefaultLayout><TrueGoodnessFrozen /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessPantry" 
          element={<DefaultLayout><TrueGoodnessPantry /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessProduce" 
          element={<DefaultLayout><TrueGoodnessProduce /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessSnacks" 
          element={<DefaultLayout><TrueGoodnessSnacks /></DefaultLayout>} 
        />
        <Route 
          path="/TrueGoodnessPet" 
          element={<DefaultLayout><TrueGoodnessPet /></DefaultLayout>} 
        />

        {/* Frederik's Routes */}
        <Route 
          path="/Frederiks" 
          element={<DefaultLayout><Frederiks /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Deli" 
          element={<DefaultLayout><FrederiksDeli /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Bakery" 
          element={<DefaultLayout><FrederiksBakery /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Pantry" 
          element={<DefaultLayout><FrederiksPantry /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Frozen" 
          element={<DefaultLayout><FrederiksFrozen /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Meat" 
          element={<DefaultLayout><FrederiksMeat /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Seafood" 
          element={<DefaultLayout><FrederiksSeafood /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Dairy" 
          element={<DefaultLayout><FrederiksDairy /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Beverage" 
          element={<DefaultLayout><FrederiksBeverage /></DefaultLayout>} 
        />
        <Route 
          path="/Frederiks-Candy" 
          element={<DefaultLayout><FrederiksCandy /></DefaultLayout>} 
        />

        {/* Meijer Brand Routes */}
        <Route 
          path="/MeijerBrand" 
          element={<DefaultLayout><MeijerBrand /></DefaultLayout>} 
        />
        <Route 
          path="/Meijer-Pantry" 
          element={<DefaultLayout><MeijerPantry /></DefaultLayout>} 
        />
        <Route 
          path="/Meijer-Dairy" 
          element={<DefaultLayout><MeijerDairy /></DefaultLayout>} 
        />
        <Route 
          path="/Meijer-Snacks" 
          element={<DefaultLayout><MeijerSnacks /></DefaultLayout>} 
        />
        <Route 
          path="/Meijer-Frozen" 
          element={<DefaultLayout><MeijerFrozen /></DefaultLayout>} 
        />
        <Route 
          path="/Meijer-Beverage" 
          element={<DefaultLayout><MeijerBeverage /></DefaultLayout>} 
        />
        <Route 
          path="/SimplyGive" 
          element={<DefaultLayout><SimplyGive /></DefaultLayout>} 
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
    </Router>
  );
}

export default App;
