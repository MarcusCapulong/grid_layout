import React from 'react';
import './App.css';

function App() {
  return (
    <div className="main-container">
      <header className="header-container">
        <div className="box orange-side"></div>
        <div className="center-group name-group">
          <div className="box name-text">Marcus Noel</div>
          <div className="box name-text">Capulong</div>
        </div>
        <div className="box orange-side"></div>
      </header>

      <main className="content-grid">
        <div className="box content-left"></div>
        <div className="content-right">
          <div className="box content-sub"></div>
          <div className="box content-sub"></div>
        </div>
      </main>

      <footer className="footer-container">
        <div className="box purple-side"></div>
        <div className="center-group info-group">
          <div className="box info-text">C-PEITEL3</div>
          <div className="box info-text">IT3B</div>
        </div>
        <div className="box purple-side"></div>
      </footer>
    </div>
  );
}

export default App;