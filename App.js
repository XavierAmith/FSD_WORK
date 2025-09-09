import logo from "./logo.svg";
import "./App.css";

function App() {
  return (
    <div className="DOG">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://dogapi.dog/api/v2/breeds"
          target="_blank"
          rel="noopener noreferrer"
        >
          ABOUT DOG INFORMATION
        </a>
      </header>
    </div>
  );
}

export default App;
