import meijer_logo from './meijer_logo.svg';
import './App.css';

function App() {
  return (
    <div className="App">
      <header className="App-header">
      <img src={meijer_logo} style={{ width: '500px', height: 'auto' }} className="App-logo" alt="meijer_logo" />
        <a
          className="App-link"
          href="https://www.meijer.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          Hello World
        </a>
      </header>
    </div>
  );
}

export default App;
