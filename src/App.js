import './App.css';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import '@fortawesome/fontawesome-free/css/all.min.css';
import Home from './Home'
import PurpleCow from './PurpleCow'
import Fresh from './Fresh'
import Frederiks from './Frederiks'
import TrueGoodness from './TrueGoodness'
import CraftedMarket from './CraftedMarket';
import MeijerBrand from './MeijerBrand';
import AllDepartments from './AllDepartments';
import FreshDeli from './Fresh-Deli';
import FreshBakery from './Fresh-Bakery';
import FreshSnacks from './Fresh-Snacks';
import FreshProduce from './Fresh-Produce';
import FreshMeat from './Fresh-Meat';
import meijer_logo from "./assets/meijer_logo.png"
import PurpleCowTubResults from './PurpleCowTubResults';
import PurpleCowCupResults from './PurpleCowCupResults';
import PurpleCowBarResults from './PurpleCowBarResults';
import PurpleCowConesResults from './PurpleCowConesResults';
import PurpleCowLimitedResults from './PurpleCowLimitedResults';
import TrueGoodnessDairy from './TrueGoodnessDairy';
import TrueGoodnessFrozen from './TrueGoodnessFrozen';
import TrueGoodnessPantry from './TrueGoodnessPantry';
import TrueGoodnessProduce from './TrueGoodnessProduce';
import TrueGoodnessSnacks from './TrueGoodnessSnacks';
import TrueGoodnessPet from './TrueGoodnessPet';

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
              <li><Link to="/CraftedMarket">Crafted Market</Link></li>
              <li><Link to="/MeijerBrand">Meijer Brand</Link></li>
            </ul>
          </nav>
        </header>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/PurpleCow" element={<PurpleCow />} />
            <Route path="/Fresh" element={<Fresh />} />
            <Route path="/TrueGoodness" element={<TrueGoodness />} />
            <Route path="/Frederiks" element={<Frederiks />} />
            <Route path="/CraftedMarket" element={<CraftedMarket />} />
            <Route path="/MeijerBrand" element={<MeijerBrand />} />
            <Route path="/AllDepartments" element={<AllDepartments />} />
            <Route path="/Fresh-Deli" element={<FreshDeli />} />
            <Route path="/Fresh-Bakery" element={<FreshBakery />} />
            <Route path="/Fresh-Snacks" element={<FreshSnacks />} />
            <Route path="/Fresh-Produce" element={<FreshProduce />} />
            <Route path="/Fresh-Meat" element={<FreshMeat />} />
            <Route path="/PurpleCowTubResults" element={<PurpleCowTubResults />} />
            <Route path="/PurpleCowCupResults" element={<PurpleCowCupResults />} />
            <Route path="/PurpleCowBarResults" element={<PurpleCowBarResults />} />
            <Route path="/PurpleCowConesResults" element={<PurpleCowConesResults />} />
            <Route path="/PurpleCowLimitedResults" element={<PurpleCowLimitedResults />} />
            <Route path="/TrueGoodnessDairy" element={<TrueGoodnessDairy />} />
            <Route path="/TrueGoodnessProduce" element={<TrueGoodnessProduce />} />
            <Route path="/TrueGoodnessSnacks" element={<TrueGoodnessSnacks />} />
            <Route path="/TrueGoodnessFrozen" element={<TrueGoodnessFrozen />} />
            <Route path="/TrueGoodnessPantry" element={<TrueGoodnessPantry />} />
            <Route path="/TrueGoodnessPet" element={<TrueGoodnessPet />} />
            <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
