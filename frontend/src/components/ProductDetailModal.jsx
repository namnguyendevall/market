import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, User, Shield, Zap, Package, Tag, Swords, Sparkles, ZoomIn, ZoomOut } from 'lucide-react';
import { formatPrice } from '../utils/format';

const ProductDetailModal = ({ isOpen, onClose, product, onBuy }) => {
  const [isZoomed, setIsZoomed] = useState(false);
  if (!product) return null;

  const containerVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: { 
      opacity: 1, scale: 1, y: 0,
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1], when: "beforeChildren", staggerChildren: 0.05 }
    },
    exit: { opacity: 0, scale: 0.95, y: 10, transition: { duration: 0.2 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center p-2 sm:p-4 z-[1000] overflow-hidden">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/95 backdrop-blur-md cursor-zoom-out"
          />

          {/* Zoom Portal */}
          <AnimatePresence>
            {isZoomed && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                onClick={() => setIsZoomed(false)}
                className="fixed inset-0 z-[2000] bg-black/90 flex items-center justify-center p-4 cursor-zoom-out"
              >
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="max-w-full max-h-full object-contain drop-shadow-[0_0_50px_rgba(251,191,36,0.3)] shadow-2xl rounded-lg"
                />
                <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
                   <ZoomOut size={32} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto volam-card rounded-xl shadow-[0_0_100px_rgba(0,0,0,1)] border-2 border-yellow-600/30 p-0"
          >
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="absolute top-3 right-3 z-50 p-1.5 rounded-full bg-black/60 text-white hover:bg-red-600/80 transition-all hover:rotate-90 active:scale-90 border border-white/10"
            >
              <X size={18} />
            </button>

            {/* Main Header / Image Section - Compacted */}
            <div className="relative w-full group overflow-hidden bg-[#020617] h-[160px] sm:h-[180px] flex items-center justify-center border-b border-yellow-900/50">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(180,83,9,0.1),transparent_70%)]"></div>
              
              {product.image ? (
                <motion.div 
                  initial={{ scale: 1.1, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  onClick={() => setIsZoomed(true)}
                  className="relative z-10 p-2 cursor-zoom-in h-fit group"
                >
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="h-28 sm:h-32 w-auto object-contain transition-transform group-hover:scale-110 duration-500" 
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/20 rounded">
                     <ZoomIn size={20} className="text-yellow-500" />
                  </div>
                </motion.div>
              ) : (
                <div className="relative z-10 flex flex-col items-center justify-center text-yellow-900/40">
                   <Package size={32} className="mb-2 opacity-30 stroke-[1px]" />
                </div>
              )}

              {/* Price Tag Overlay - Neatly Aligned */}
              <div className="absolute top-4 left-4 z-20">
                <motion.div 
                   initial={{ x: -20, opacity: 0 }}
                   animate={{ x: 0, opacity: 1 }}
                   className="bg-black/80 backdrop-blur-md px-3 py-1 rounded border border-yellow-600/30 shadow-2xl"
                >
                   <p className="text-[7px] text-yellow-600 uppercase font-black tracking-[0.2em] mb-[-2px]">VẬT GIÁ</p>
                   <p className="text-sm sm:text-base font-black text-white italic">
                      {formatPrice(product.priceVan, product.priceKD)}
                   </p>
                </motion.div>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-4 sm:p-6 relative">
               {/* Title Section */}
               <motion.div variants={itemVariants} className="text-center mb-6 relative z-10">
                  <div className="flex items-center justify-center gap-2 mb-1">
                    <Sparkles size={10} className="text-yellow-500/50 animate-pulse" />
                    <span className="text-[9px] uppercase tracking-[0.3em] text-yellow-600/80 font-bold">THẦN BINH TRUYỀN THUYẾT</span>
                    <Sparkles size={10} className="text-yellow-500/50 animate-pulse" />
                  </div>
                  
                  <h2 className="text-2xl sm:text-3xl italic font-black uppercase tracking-tight mb-3 bg-gradient-to-b from-yellow-100 to-yellow-600 bg-clip-text text-transparent py-1">
                    {product.name}
                  </h2>

                  <div className="flex flex-wrap justify-center gap-2">
                    <span className="bg-slate-900/80 border border-slate-700/50 px-3 py-0.5 rounded-sm text-[9px] uppercase font-bold text-slate-400 tracking-widest">{product.category}</span>
                    {product.gender !== 'tất cả' && (
                      <span className={`border px-3 py-0.5 rounded-sm text-[9px] uppercase font-bold tracking-widest ${
                        product.gender === 'nam' ? 'border-blue-500/30 bg-blue-950/20 text-blue-400' : 'border-pink-500/30 bg-pink-950/20 text-pink-400'
                      }`}>Phái {product.gender === 'nam' ? 'Nam' : 'Nữ'}</span>
                    )}
                    {product.element !== 'không' && (
                      <span className={`border px-3 py-0.5 rounded-sm text-[9px] uppercase font-bold tracking-widest bg-slate-900/50 ${
                        product.element === 'kim' ? 'border-yellow-500/30 text-yellow-500' :
                        product.element === 'mộc' ? 'border-green-500/30 text-green-400' :
                        product.element === 'thủy' ? 'border-blue-500/30 text-blue-400' :
                        product.element === 'hỏa' ? 'border-red-500/30 text-red-500' :
                        'border-orange-500/30 text-orange-500'
                      }`}>Hệ {product.element}</span>
                    )}
                  </div>
               </motion.div>

               {/* Description Section */}
               <motion.div variants={itemVariants} className="mb-6 relative z-10">
                  <div className="flex items-center gap-2 mb-2 opacity-10">
                    <div className="h-[1px] flex-1 bg-yellow-600"></div>
                    <span className="text-[7px] uppercase font-black text-yellow-600">Lai Lịch</span>
                    <div className="h-[1px] flex-1 bg-yellow-600"></div>
                  </div>
                  <p className="text-gray-400 italic leading-snug text-xs text-center px-4">
                    "{product.description || "Báu vật kỳ bí của giới võ lâm..."}"
                  </p>
               </motion.div>

               {/* Seller / Status Info */}
               <div className="grid grid-cols-2 gap-3 mb-6 relative z-10">
                  <motion.div variants={itemVariants} className="bg-white/5 p-2 rounded border border-white/5 group transition-colors">
                    <p className="text-[7px] text-gray-500 uppercase font-black tracking-widest mb-0.5 flex items-center gap-1">
                      <User size={8}/> Chủ Nhân
                    </p>
                    <p className="text-xs font-bold text-yellow-500 italic truncate">@{product.seller?.username}</p>
                  </motion.div>

                  <motion.div variants={itemVariants} className="bg-white/5 p-2 rounded border border-white/5 group transition-colors">
                    <p className="text-[7px] text-gray-500 uppercase font-black tracking-widest mb-0.5 flex items-center gap-1">
                       <Tag size={8}/> Trạng thái
                    </p>
                    <div className="flex items-center gap-1">
                       <div className={`w-1 h-1 rounded-full ${product.status === 'available' ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`}></div>
                       <p className={`text-[8px] font-black uppercase tracking-widest ${product.status === 'available' ? 'text-green-500' : 'text-yellow-500'}`}>
                         {product.status === 'available' ? 'CÒN HÀNG' : 'ĐANG GD'}
                       </p>
                    </div>
                  </motion.div>
               </div>

               {/* Action Button */}
               <motion.button 
                variants={itemVariants}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onBuy(product._id, product.seller?.zalo)}
                className="w-full relative group overflow-hidden"
              >
                <div className="h-full w-full bg-gradient-to-r from-yellow-700 to-yellow-800 p-[1px] rounded-lg shadow-xl">
                  <div className="bg-slate-950 rounded-[7px] p-2.5 group-hover:bg-transparent transition-colors duration-300">
                    <span className="flex items-center justify-center gap-2 text-xs font-black italic tracking-[0.2em] text-yellow-500 group-hover:text-white transition-colors duration-300">
                       HÀNH HIỆP LIÊN HỆ <ExternalLink size={14} />
                    </span>
                  </div>
                </div>
              </motion.button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ProductDetailModal;
