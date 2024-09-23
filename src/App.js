
import React from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Home from './Home'
<<<<<<< HEAD
import PurpleCow from './PurpleCow'
import Fresh from './Fresh'
import FreshDeli from './Fresh-Deli';
import FreshBakery from './Fresh-Bakery';
import FreshSnacks from './Fresh-Snacks';
import FreshProduce from './Fresh-Produce';
import FreshMeat from './Fresh-Meat';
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
import TrueGoodness from './TrueGoodness'
import CraftedMarket from './CraftedMarket';
import MeijerBrand from './MeijerBrand';
import MeijerPantry from './Meijer-Pantry'
import MeijerDairy from './Meijer-Dairy'
import MeijerSnacks from './Meijer-Snacks'
import MeijerFrozen from './Meijer-Frozen'
import MeijerBeverage from './Meijer-Beverage'
import SimplyGive from './SimplyGive'; 
import AllDepartments from './AllDepartments';
import meijer_logo from "./assets/meijer_logo.png"
=======
// Purple Cow
import PurpleCow from './PurpleCow'
>>>>>>> main
import PurpleCowTubResults from './PurpleCowTubResults';
import PurpleCowCupResults from './PurpleCowCupResults';
import PurpleCowBarResults from './PurpleCowBarResults';
import PurpleCowConesResults from './PurpleCowConesResults';
import PurpleCowLimitedResults from './PurpleCowLimitedResults';
<<<<<<< HEAD
=======
// Fresh
import Fresh from './Fresh'
import FreshDeli from './Fresh-Deli';
import FreshBakery from './Fresh-Bakery';
import FreshSnacks from './Fresh-Snacks';
import FreshProduce from './Fresh-Produce';
import FreshMeat from './Fresh-Meat';
// True Goodness
import TrueGoodness from './TrueGoodness'
>>>>>>> main
import TrueGoodnessDairy from './TrueGoodnessDairy';
import TrueGoodnessFrozen from './TrueGoodnessFrozen';
import TrueGoodnessPantry from './TrueGoodnessPantry';
import TrueGoodnessProduce from './TrueGoodnessProduce';
import TrueGoodnessSnacks from './TrueGoodnessSnacks';
import TrueGoodnessPet from './TrueGoodnessPet';
<<<<<<< HEAD
=======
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
>>>>>>> main
import Login from './Login';


function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <Link to="/">
            <img src={meijer_logo} style={{ width: '100px', height: 'auto' }} className="App-logo" alt="meijer_logo" />
          </Link>
          <div className="search-bar">
            <input type="text" placeholder="Search" />
            <button type="submit" className="search-btn">
              <i className="fas fa-search"></i>
            </button>
          </div>
          <div className="dropdowns">
            <div className="dropdown">
              <i className="fas fa-user"></i> 
                <span>
                  <Link to="/Login" class="link">
                    Sign In
                  </Link>
                </span>
              <i className="fas fa-chevron-down"></i> 
            </div>
            <div className="dropdown">
              <i className="fas fa-shopping-bag"></i> 
                <span>Pickup</span>
              <i className="fas fa-chevron-down"></i> 
            </div>
            <div className="dropdown">
              <i className="fas fa-shopping-cart"></i> 
                <span>Cart</span>
              <i className="fas fa-chevron-down"></i> 
            </div>
          </div>
        </header>
        <header className="Navigator">
          <nav>
            <ul>
              <li>         
                <Link to="/AllDepartments">
                  <i class="fa-solid fa-list"></i>
                  All Departments
                </Link>
              </li>
              <li><Link to="/PurpleCow">Purple Cow</Link></li>
              <li><Link to="/Fresh">Fresh</Link></li>
              <li><Link to="/TrueGoodness">True Goodness</Link></li>
              <li><Link to="/Frederiks">Frederiks</Link></li>
              <li><Link to="/MeijerBrand">Meijer Brand</Link></li>
              <li><Link to="/SimplyGive">Simply Give</Link></li>
            </ul>
          </nav>
        </header>
        <Routes>
            <Route path="/" element={<Home />} />
<<<<<<< HEAD
            <Route path="/PurpleCow" element={<PurpleCow />} />
=======
            <Route path="/login" element={<Login />} />
            <Route path="/AllDepartments" element={<AllDepartments />} />
            {/* Purple Cow */}
            <Route path="/PurpleCow" element={<PurpleCow />} />
            <Route path="/PurpleCowTubResults" element={<PurpleCowTubResults />} />
            <Route path="/PurpleCowCupResults" element={<PurpleCowCupResults />} />
            <Route path="/PurpleCowBarResults" element={<PurpleCowBarResults />} />
            <Route path="/PurpleCowConesResults" element={<PurpleCowConesResults />} />
            <Route path="/PurpleCowLimitedResults" element={<PurpleCowLimitedResults />} />
            {/* Fresh */}
>>>>>>> main
            <Route path="/Fresh" element={<Fresh />} />
            <Route path="/Fresh-Deli" element={<FreshDeli />} />
            <Route path="/Fresh-Bakery" element={<FreshBakery />} />
            <Route path="/Fresh-Snacks" element={<FreshSnacks />} />
            <Route path="/Fresh-Produce" element={<FreshProduce />} />
            <Route path="/Fresh-Meat" element={<FreshMeat />} />
<<<<<<< HEAD
            <Route path="/TrueGoodness" element={<TrueGoodness />} />
=======
            {/* True Goodness */}
            <Route path="/TrueGoodness" element={<TrueGoodness />} />
            <Route path="/TrueGoodnessDairy" element={<TrueGoodnessDairy />} />
            <Route path="/TrueGoodnessProduce" element={<TrueGoodnessProduce />} />
            <Route path="/TrueGoodnessSnacks" element={<TrueGoodnessSnacks />} />
            <Route path="/TrueGoodnessFrozen" element={<TrueGoodnessFrozen />} />
            <Route path="/TrueGoodnessPantry" element={<TrueGoodnessPantry />} />
            <Route path="/TrueGoodnessPet" element={<TrueGoodnessPet />} />
            {/* Frederik's */}
>>>>>>> main
            <Route path="/Frederiks" element={<Frederiks />} />
            <Route path="/Frederiks-Deli" element={<FrederiksDeli />} />
            <Route path="/Frederiks-Bakery" element={<FrederiksBakery />} />
            <Route path="/Frederiks-Pantry" element={<FrederiksPantry />} />
            <Route path="/Frederiks-Frozen" element={<FrederiksFrozen />} />
            <Route path="/Frederiks-Meat" element={<FrederiksMeat />} />
            <Route path="/Frederiks-Seafood" element={<FrederiksSeafood />} />
            <Route path="/Frederiks-Dairy" element={<FrederiksDairy />} />
            <Route path="/Frederiks-Beverage" element={<FrederiksBeverage />} />
            <Route path="/Frederiks-Candy" element={<FrederiksCandy />} />
<<<<<<< HEAD
            <Route path="/CraftedMarket" element={<CraftedMarket />} />
=======
            {/* Meijer Brand */}
>>>>>>> main
            <Route path="/MeijerBrand" element={<MeijerBrand />} />
            <Route path="/Meijer-Pantry" element={<MeijerPantry />} />
            <Route path="/Meijer-Dairy" element={<MeijerDairy />} />
            <Route path="/Meijer-Snacks" element={<MeijerSnacks />} />
            <Route path="/Meijer-Frozen" element={<MeijerFrozen />} />
            <Route path="/Meijer-Beverage" element={<MeijerBeverage />} />
            <Route path="/SimplyGive" element={<SimplyGive />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
