import React, { createContext, useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Marketplace from './pages/Marketplace';
import Login from './pages/Login';
import Register from './pages/Register';
import PostProduct from './pages/PostProduct';
import Dashboard from './pages/Dashboard';
import CharacterSidebar from './components/CharacterSidebar';

export const AuthContext = createContext();

function App() {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    try {
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });
  
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
    } else {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
  }, [token, user]);

  return (
    <AuthContext.Provider value={{ user, setUser, token, setToken }}>
      <Router>
        <div className="min-h-screen bg-slate-950/20">
          {token && <Navbar />}
          <main className="container mx-auto px-2 sm:px-4 py-4 sm:py-8 flex flex-col lg:flex-row gap-6 lg:gap-8">
            <div className="flex-1 min-w-0">
              <Routes>
                <Route path="/login" element={!token ? <Login /> : <Navigate to="/" />} />
                <Route path="/register" element={!token ? <Register /> : <Navigate to="/" />} />
                <Route path="/" element={token ? <Marketplace /> : <Navigate to="/login" />} />
                <Route path="/post" element={token ? <PostProduct /> : <Navigate to="/login" />} />
                <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
              </Routes>
            </div>
            {token && (
              <div className="w-full lg:w-auto">
                <CharacterSidebar />
              </div>
            )}
          </main>
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;
