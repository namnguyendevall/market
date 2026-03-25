import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../App';
import { ShoppingBag, PlusCircle, LayoutDashboard, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, setToken, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const logout = () => {
    setToken(null);
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className="glass-nav p-2 sm:p-4 sticky top-0 z-50">
      <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0">
        <Link to="/" className="text-2xl sm:text-3xl italic heroic-title">
          Brother Guild
        </Link>
        <div className="flex gap-4 sm:gap-8 items-center font-bold">
          <Link to="/" className="flex items-center gap-1 sm:gap-2 text-yellow-500/80 hover:text-yellow-400 transition-all hover:scale-110">
            <ShoppingBag size={20} /> <span className="hidden sm:inline uppercase tracking-[0.1em] sm:tracking-widest text-xs sm:text-base">Shop</span>
          </Link>
          <Link to="/post" className="flex items-center gap-1 sm:gap-2 text-yellow-500/80 hover:text-yellow-400 transition-all hover:scale-110">
            <PlusCircle size={20} /> <span className="hidden sm:inline uppercase tracking-[0.1em] sm:tracking-widest text-xs sm:text-base">Rao Bán</span>
          </Link>
          <Link to="/dashboard" className="flex items-center gap-1 sm:gap-2 text-yellow-500/80 hover:text-yellow-400 transition-all hover:scale-110">
            <LayoutDashboard size={20} /> <span className="hidden sm:inline uppercase tracking-[0.1em] sm:tracking-widest text-xs sm:text-base">Của Tôi</span>
          </Link>
          <button onClick={logout} className="flex items-center gap-1 sm:gap-2 text-red-500/80 hover:text-red-400 transition-all hover:scale-110">
            <LogOut size={20} /> <span className="hidden sm:inline uppercase tracking-[0.1em] sm:tracking-widest text-xs sm:text-base">Thoát</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
