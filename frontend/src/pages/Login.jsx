import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api'; // Added this import
import { AuthContext } from '../App';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const { setToken, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/login', { username, password });
      setToken(res.data.token);
      localStorage.setItem('token', res.data.token); // Added this line to store token in localStorage
      setUser(res.data.user);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <div className="glass-card p-8 w-full max-w-md">
        <h2 className="text-3xl italic heroic-title mb-8 text-center uppercase tracking-widest">Đăng Nhập Bang Hội</h2>
        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-yellow-500/80 mb-2 uppercase tracking-tighter">Tài Khoản</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Nhập tên nhân vật..."
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-yellow-500/80 mb-2 uppercase tracking-tighter">Mật Mã</label>
            <input 
              type="password" 
              className="input-field" 
              placeholder="••••••••"
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required 
            />
          </div>
          <button type="submit" className="btn-primary w-full mt-6">Vào Bang</button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-400">
          Chưa có danh phận? <Link to="/register" className="text-yellow-500 hover:underline font-bold">Gia Nhập Ngay</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
