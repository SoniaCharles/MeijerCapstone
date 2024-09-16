import './Fresh-Deli.css';
import { Link } from 'react-router-dom';

function FreshDeli() {
    return (
        <div>
            <div class="page-nav">
                <Link to="/">
                    <p>Meijer</p>
                </Link>
                <p> | </p>
                <Link to="/Fresh">
                    <p>Fresh</p>
                </Link>
                <p> | </p>
                <p>Deli</p>
            </div>
            <h1>Shop Fresh Deli Products</h1>
        </div>
    );
}
  
export default FreshDeli;