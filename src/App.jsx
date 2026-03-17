import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import React, { useState, useMemo } from 'react';
import { AuthContext } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Reviews from './pages/Reviews';
import Contact from './pages/Contact';
import Login from './pages/Login';
import './App.css';

// Mock products data
const mockProducts = [
  { id: 1, name: 'Laptop', price: 999, description: 'High-performance laptop' },
  { id: 2, name: 'Phone', price: 699, description: 'Latest smartphone' },
  { id: 3, name: 'Tablet', price: 399, description: 'Portable tablet' },
];

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const appName = import.meta.env.VITE_APP_NAME || 'SPA Routing Demo';
  const envMode = import.meta.env.MODE;

  const authValue = useMemo(
    () => ({
      isLoggedIn,
      login: () => setIsLoggedIn(true),
      logout: () => setIsLoggedIn(false),
    }),
    [isLoggedIn]
  );

  return (
    <AuthContext.Provider value={authValue}>
      <Router>
        <div className="app">
          <header className="app-header">
            <h1>{appName}</h1>
            <div className="env-badge">{envMode}</div>
          </header>

          <nav>
            <ul>
              <li>
                <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Home
                </NavLink>
              </li>
              <li>
                <NavLink to="/products" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Products
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : '')}>
                  Contact
                </NavLink>
              </li>
              {isLoggedIn ? (
                <li>
                  <button onClick={authValue.logout}>Logout</button>
                </li>
              ) : (
                <li>
                  <NavLink to="/login" className={({ isActive }) => (isActive ? 'active' : '')}>
                    Login
                  </NavLink>
                </li>
              )}
            </ul>
          </nav>
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<Products products={mockProducts} />} />
              <Route path="/products/:id" element={<ProductDetail products={mockProducts} />}>
                <Route path="reviews" element={<Reviews />} />
              </Route>
              <Route
                path="/contact"
                element={
                  <ProtectedRoute>
                    <Contact />
                  </ProtectedRoute>
                }
              />
              <Route path="/login" element={<Login />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;
