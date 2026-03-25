import React, { useState, useContext } from 'react';
import { AuthContext } from '../App';
import api from '../utils/api';
import { User, Shield, Info, Edit2, Check, X, Phone } from 'lucide-react';

const CharacterSidebar = () => {
  const { user, setUser, token } = useContext(AuthContext);
  const [isEditingZalo, setIsEditingZalo] = useState(false);
  const [newZalo, setNewZalo] = useState(user?.zalo || '');
  const [isLoading, setIsLoading] = useState(false);

  if (!user) return null;

  const handleUpdateZalo = async () => {
    setIsLoading(true);
    try {
      const res = await api.put('/auth/update-zalo', { zalo: newZalo });
      const updatedUser = { ...user, zalo: res.data.zalo };
      setUser(updatedUser);
      localStorage.setItem('user', JSON.stringify(updatedUser)); // Keep localStorage update
      setIsEditingZalo(false);
    } catch (err) {
      alert(err.response?.data?.message || 'Có lỗi xảy ra');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <aside className="sidebar-character glass-card">
      <h2 className="heroic-title text-xl mb-6 flex items-center gap-2 border-b border-yellow-500/20 pb-4 w-full justify-center">
        <Shield className="text-yellow-500" /> Tài Khoản Brother
      </h2>

      <div className="w-full space-y-4">
        <div className="flex items-center gap-3 p-3 bg-white/5 rounded border border-white/10">
          <User className="text-yellow-600" size={20} />
          <div className="flex-1">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest">Danh Tính</p>
            <p className="font-bold text-yellow-500 italic">@{user.username}</p>
          </div>
        </div>

        <div className="relative group flex items-center gap-3 p-3 bg-white/5 rounded border border-white/10 transition-all hover:border-[#b45309]/50">
          <Phone className="text-yellow-500" size={20} />
          <div className="flex-1 overflow-hidden">
            <p className="text-[10px] text-gray-400 uppercase tracking-widest flex justify-between items-center">
              Zalo Liên Hệ 
              {!isEditingZalo && (
                <Edit2 
                  size={12} 
                  className="cursor-pointer text-gray-500 hover:text-yellow-500 transition-colors" 
                  onClick={() => setIsEditingZalo(true)}
                />
              )}
            </p>
            {isEditingZalo ? (
              <div className="flex items-center gap-1 mt-1">
                <input
                  className="bg-black/40 border border-[#b45309]/50 text-xs p-1 rounded w-full outline-none text-yellow-500"
                  value={newZalo}
                  onChange={(e) => setNewZalo(e.target.value)}
                  autoFocus
                />
                <button onClick={handleUpdateZalo} className="text-green-500 hover:scale-110" disabled={isLoading}>
                  {isLoading ? '...' : <Check size={14}/>}
                </button>
                <button onClick={() => {setIsEditingZalo(false); setNewZalo(user.zalo)}} className="text-red-500 hover:scale-110"><X size={14}/></button>
              </div>
            ) : (
              <p className="text-sm truncate text-gray-300 font-medium">{user.zalo || 'Chưa thiết lập'}</p>
            )}
          </div>
        </div>

        <div className="p-4 bg-yellow-500/10 rounded border border-yellow-500/20 shadow-inner">
          <div className="flex justify-between mb-2">
            <span className="text-[10px] text-yellow-500 font-bold tracking-widest">NỘI CÔNG</span>
            <span className="text-[10px] text-yellow-500 font-bold">99%</span>
          </div>
          <div className="w-full bg-black/50 h-1.5 rounded-full overflow-hidden">
            <div className="bg-gradient-to-r from-yellow-700 via-yellow-500 to-yellow-400 h-full w-[99%] animate-pulse"></div>
          </div>
        </div>
      </div>

      <div className="mt-auto w-full text-center p-4 border-t border-white/5 italic text-[10px] text-gray-500 uppercase tracking-widest">
        "Honor • Brotherhood • Strength"
      </div>
    </aside>
  );
};

export default CharacterSidebar;
