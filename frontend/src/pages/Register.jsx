import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../utils/api';
import { AuthContext } from '../App';

const Register = () => {
  const [formData, setFormData] = useState({ username: '', password: '', zalo: '' });
  const { setToken, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post('/auth/register', formData);
      setToken(res.data.token);
      localStorage.setItem('token', res.data.token);
      setUser(res.data.user);
      navigate('/');
    } catch (err) {
      alert(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-[80vh]">
      <div className="glass-card p-8 w-full max-w-md">
        <h2 className="text-3xl italic heroic-title mb-8 text-center uppercase tracking-widest">Gia Nhập Brother</h2>
        <form onSubmit={handleRegister} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-yellow-500/80 mb-2 uppercase tracking-tighter">Tên Nhân Vật</label>
            <input 
              type="text" 
              className="input-field" 
              placeholder="Hành hiệp trượng nghĩa..."
              value={formData.username} 
              onChange={(e) => setFormData({...formData, username: e.target.value})} 
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-yellow-500/80 mb-2 uppercase tracking-tighter">Mật Mã</label>
            <input 
              type="password" 
              className="input-field" 
              placeholder="Bảo mật tuyệt đối..."
              value={formData.password} 
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              required 
            />
          </div>
          <div>
            <label className="block text-sm font-bold text-yellow-500/80 mb-2 uppercase tracking-tighter">Số Điện Thoại / Zalo</label>
            <input 
              type="text" 
              className="input-field" 
              value={formData.zalo} 
              onChange={(e) => setFormData({...formData, zalo: e.target.value})} 
              required 
              placeholder="09xxx..."
            />
          </div>
          <button type="submit" className="btn-primary w-full mt-6">Đăng Ký Danh Phận</button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-400">
          Đã là thành viên? <Link to="/login" className="text-yellow-500 hover:underline font-bold">Đăng Nhập</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
