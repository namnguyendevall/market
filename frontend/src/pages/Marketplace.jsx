import React, { useState, useEffect, useContext, useMemo } from 'react';
import api from '../utils/api';
import { AuthContext } from '../App';
import { Search, Filter, ShoppingBag, ExternalLink, Swords, Sparkles, Package, User, Zap, Tag } from 'lucide-react';
import { formatPrice } from '../utils/format';
import { motion, AnimatePresence } from 'framer-motion';
import { CATEGORIES } from '../utils/constants';
import ProductDetailModal from '../components/ProductDetailModal';
import HeroicModal from '../components/HeroicModal';

const Marketplace = () => {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    gender: '',
    element: ''
  });
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [modalConfig, setModalConfig] = useState({ isOpen: false, type: 'success', title: '', message: '' });
  const { token } = useContext(AuthContext);

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  useEffect(() => {
    fetchProducts();
  }, []);

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filters]);

  const fetchProducts = async () => {
    try {
      const res = await api.get('/products');
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = !filters.category || product.category === filters.category;
      const matchesGender = !filters.gender || product.gender === filters.gender;
      const matchesElement = !filters.element || product.element === filters.element;
      return matchesSearch && matchesCategory && matchesGender && matchesElement;
    });
  }, [products, searchTerm, filters]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const currentItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const buyProduct = async (id, sellerZalo) => {
    try {
      await api.put(`/products/buy/${id}`);
      const zaloLink = sellerZalo.startsWith('http') ? sellerZalo : `https://zalo.me/${sellerZalo}`;
      window.open(zaloLink, '_blank');
      fetchProducts();
      setModalConfig({
        isOpen: true,
        type: 'success',
        title: 'Đặt Chỗ Thành Công',
        message: 'Huynh đài đã đặt chỗ vật phẩm này. Hãy liên hệ người bán trên Zalo để hoàn tất giao dịch!'
      });
    } catch (err) {
      setModalConfig({
        isOpen: true,
        type: 'error',
        title: 'Lỗi Giao Dịch',
        message: err.response?.data?.message || 'Có lỗi xảy ra, xin hãy thử lại sau.'
      });
    }
  };

  const openDetail = (product) => {
    setSelectedProduct(product);
    setIsDetailOpen(true);
  };

  return (
    <div className="p-2 sm:p-6 max-w-7xl mx-auto">
      <HeroicModal 
        isOpen={modalConfig.isOpen}
        onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
        type={modalConfig.type}
        title={modalConfig.title}
        message={modalConfig.message}
      />

      <ProductDetailModal 
        isOpen={isDetailOpen} 
        onClose={() => setIsDetailOpen(false)} 
        product={selectedProduct}
        onBuy={buyProduct}
      />

      <motion.h1 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-3xl sm:text-5xl heroic-title mb-8 sm:mb-12 text-center uppercase tracking-[0.15em] sm:tracking-[0.3em] font-black"
      >
        Chợ Bang Hội
      </motion.h1>

      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="filter-container grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-center mb-6 sm:mb-10"
      >
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Tìm kiếm báu vật..." 
            className="search-input pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-2">
          <Filter size={18} className="text-yellow-500/80" />
          <select 
            className="filter-select"
            value={filters.category}
            onChange={(e) => setFilters({...filters, category: e.target.value})}
          >
            <option value="">Tất cả thể loại</option>
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <User size={18} className="text-yellow-500/80" />
          <select 
            className="filter-select"
            value={filters.gender}
            onChange={(e) => setFilters({...filters, gender: e.target.value})}
          >
            <option value="">Cả Nam & Nữ</option>
            <option value="nam">Trang bị Nam</option>
            <option value="nữ">Trang bị Nữ</option>
            <option value="tất cả">Dùng chung</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          <Zap size={18} className="text-yellow-500/80" />
          <select 
            className="filter-select"
            value={filters.element}
            onChange={(e) => setFilters({...filters, element: e.target.value})}
          >
            <option value="">Tất cả hệ</option>
            <option value="kim">Hệ Kim</option>
            <option value="mộc">Hệ Mộc</option>
            <option value="thủy">Hệ Thủy</option>
            <option value="hỏa">Hệ Hỏa</option>
            <option value="thổ">Hệ Thổ</option>
          </select>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
        <AnimatePresence mode='popLayout'>
          {currentItems.map((product, index) => (
            <motion.div 
              key={product._id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
              transition={{ delay: index * 0.05 }}
              className="volam-card rounded-lg flex flex-col h-full overflow-hidden"
            >
              {product.image && (
                  <div 
                    className="h-32 sm:h-44 overflow-hidden relative border-b border-yellow-900/30 cursor-pointer group"
                    onClick={() => openDetail(product)}
                  >
                      <img src={product.image} alt={product.name} className="w-full h-full object-cover opacity-80 group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#020617] to-transparent opacity-60"></div>
                      <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-md px-2 py-0.5 border border-red-500/30 rounded text-red-500 font-black text-[10px] sm:text-xs">
                        {formatPrice(product.priceVan, product.priceKD)}
                      </div>
                  </div>
              )}
              
              <div className="p-3 sm:p-5 flex flex-col flex-1">
                <div className="mb-2 sm:mb-4">
                  <h3 
                    className="text-lg sm:text-xl volam-title gold-text mb-1 break-words leading-tight capitalize italic cursor-pointer hover:underline underline-offset-4"
                    onClick={() => openDetail(product)}
                  >
                    {product.name}
                  </h3>
                  <div className="flex flex-wrap gap-1">
                    <span className="text-[8px] sm:text-[10px] uppercase font-bold px-1.5 py-0.5 bg-slate-800/80 text-slate-300 border border-slate-700/50 rounded-sm">
                      {product.category}
                    </span>
                    {product.element !== 'không' && (
                      <span className={`text-[8px] sm:text-[10px] uppercase font-bold px-1.5 py-0.5 border rounded-sm ${
                        product.element === 'kim' ? 'bg-yellow-400/20 text-yellow-400 border-yellow-600/30' :
                        product.element === 'mộc' ? 'bg-green-600/20 text-green-400 border-green-600/30' :
                        product.element === 'thủy' ? 'bg-blue-400/20 text-blue-400 border-blue-400/30' :
                        product.element === 'hỏa' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                        'bg-orange-600/20 text-orange-400 border-orange-600/30'
                      }`}>
                        {product.element}
                      </span>
                    )}
                  </div>
                </div>

                <p className="text-gray-400 text-[10px] sm:text-xs mb-3 sm:mb-5 line-clamp-2 leading-relaxed flex-1 italic overflow-hidden">
                  {product.description}
                </p>

                <div className="flex justify-between items-center text-[8px] sm:text-[10px] font-bold text-gray-500 mb-3 sm:mb-5 uppercase tracking-widest border-t border-white/5 pt-2 sm:pt-4">
                  <span className="text-yellow-600/80">Chủ: {product.seller?.username}</span>
                  <span className={`flex items-center gap-0.5 ${product.status === 'available' ? 'text-green-600' : 'text-yellow-600'}`}>
                    <Tag size={8}/> {product.status === 'available' ? 'Có' : 'Chờ'}
                  </span>
                </div>

                <button 
                  onClick={() => buyProduct(product._id, product.seller?.zalo)}
                  className="btn-primary w-full py-1.5 sm:py-2.5 text-[10px] sm:text-xs font-black uppercase tracking-widest"
                >
                  Liên Hệ
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {totalPages > 1 && (
        <div className="mt-12 flex justify-center items-center gap-4">
          <button 
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
            className="p-2 rounded bg-white/5 border border-white/10 text-yellow-500/80 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
          >
            Quay Lại
          </button>
          
          <div className="flex gap-2">
            {[...Array(totalPages)].map((_, i) => (
              <button 
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-8 h-8 rounded flex items-center justify-center text-xs font-bold transition-all ${
                  currentPage === i + 1 
                    ? 'bg-yellow-600 text-white shadow-lg shadow-yellow-600/20 border border-yellow-400/50 scale-110' 
                    : 'bg-white/5 text-gray-400 hover:text-yellow-500/80 border border-white/10'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button 
            disabled={currentPage === totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
            className="p-2 rounded bg-white/5 border border-white/10 text-yellow-500/80 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white/10 transition-colors"
          >
            Tiếp Theo
          </button>
        </div>
      )}

      {filteredProducts.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-500 mt-32"
          >
            <div className="text-6xl mb-4 text-gray-700 font-black italic">!</div>
            <p className="text-xl font-bold italic">Không tìm thấy trang bị phù hợp...</p>
            <button 
              onClick={() => {setSearchTerm(''); setFilters({category: '', gender: '', element: ''})}}
              className="mt-4 text-yellow-600 hover:text-yellow-500 underline underline-offset-4"
            >
              Hủy tất cả bộ lọc
            </button>
          </motion.div>
      )}
    </div>
  );
};

export default Marketplace;
