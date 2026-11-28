import Input from './main.jsx';

function App() {
  return (
    <div className="app-container">
      <div className="card">
        <div className="card-header">
          <div className="badge"> project Week 16</div>
          <h1>Iran City Finder</h1>
          <p className="subtitle">Start typing an Iranian city name </p>
        </div>

        <Input hint="City name..." />

        <div className="card-footer">
          <p>I hope you have found the city you were looking for</p>
        </div>
      </div>
    </div>
  );
}

export default App;
