import React, { useState, useEffect, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../App';
import { Check, X, MessageSquare, AlertTriangle } from 'lucide-react';
import { formatPrice } from '../utils/format';
import HeroicModal from '../components/HeroicModal';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [modalConfig, setModalConfig] = useState({ isOpen: false, type: 'success', title: '', message: '' });
  const { token } = useContext(AuthContext);

  useEffect(() => {
    fetchMyProducts();
  }, []);

  const fetchMyProducts = async () => {
    try {
      const res = await api.get('/products/my-products');
      setProducts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleConfirmAction = (id, type) => {
    if (type === 'confirm') {
      setModalConfig({
        isOpen: true,
        type: 'warning',
        title: 'Xác Nhận Giao Dịch',
        message: 'Huynh đài chắc chắn đã nhận được tiền và muốn bàn giao báu vật này chứ?',
        onConfirm: () => confirmSale(id)
      });
    } else {
      setModalConfig({
        isOpen: true,
        type: 'warning',
        title: 'Hủy Giao Dịch',
        message: 'Huynh đài muốn hủy giao dịch này và đưa báu vật quay lại Chợ?',
        onConfirm: () => cancelSale(id)
      });
    }
  };

  const confirmSale = async (id) => {
    try {
      await api.put(`/products/confirm/${id}`);
      fetchMyProducts();
      setModalConfig({
        isOpen: true,
        type: 'success',
        title: 'Thành Công',
        message: 'Báu vật đã được bàn giao thành công. Chúc mừng huynh đài!'
      });
    } catch (err) {
      setModalConfig({
        isOpen: true,
        type: 'error',
        title: 'Thất Bại',
        message: err.response?.data?.message || 'Có lỗi xảy ra trong quá trình bàn giao.'
      });
    }
  };

  const cancelSale = async (id) => {
    try {
      await api.put(`/products/cancel/${id}`);
      fetchMyProducts();
      setModalConfig({
        isOpen: true,
        type: 'success',
        title: 'Đã Hủy',
        message: 'Giao dịch đã được hủy. Báu vật hiện đã quay lại Chợ.'
      });
    } catch (err) {
      setModalConfig({
        isOpen: true,
        type: 'error',
        title: 'Lỗi',
        message: 'Không thể hủy giao dịch vào lúc này.'
      });
    }
  };

  return (
    <div className="p-2 sm:p-6 max-w-6xl mx-auto">
      <HeroicModal 
        isOpen={modalConfig.isOpen}
        onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
        type={modalConfig.type}
        title={modalConfig.title}
        message={modalConfig.message}
        onConfirm={modalConfig.onConfirm}
      />

      <h1 className="text-3xl sm:text-4xl italic heroic-title mb-6 sm:mb-10 uppercase tracking-[0.1em] sm:tracking-widest text-center">Kho Đồ Của Tôi</h1>
      <div className="volam-card p-0.5 sm:p-1 rounded-lg overflow-hidden border-[#b45309]/50 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px] sm:min-w-full">
            <thead className="bg-[#b45309]/20 text-[#fbbf24] font-black uppercase text-[10px] sm:text-xs tracking-tighter sm:tracking-widest border-b border-[#b45309]/30">
              <tr>
                <th className="p-5">Vật Phẩm</th>
                <th className="p-5 text-center">Giá Trị</th>
                <th className="p-5 text-center">Trạng Thái</th>
                <th className="p-5">Người Mua</th>
                <th className="p-5 text-center">Hành Động</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {products.map(product => (
                <tr key={product._id} className="hover:bg-white/5 transition-colors group">
                  <td className="p-5 flex items-center gap-4">
                      <div className="relative">
                        {product.image ? (
                          <img src={product.image} className="w-14 h-14 rounded border border-[#b45309]/30 object-cover shadow-lg" alt={product.name}/>
                        ) : (
                          <div className="w-14 h-14 rounded border border-dashed border-gray-700 bg-gray-900/50 flex items-center justify-center text-gray-600 text-[10px]">No Image</div>
                        )}
                        <span className="absolute -top-2 -left-2 bg-slate-900 border border-[#b45309]/30 text-[8px] px-1.5 py-0.5 rounded-sm text-gray-400 uppercase font-bold">LV.1</span>
                      </div>
                      <div className="flex flex-col">
                          <span className="font-black text-[#fbbf24] italic text-lg leading-tight group-hover:text-yellow-400 transition-colors">{product.name}</span>
                          <span className="text-[10px] text-gray-400 uppercase tracking-tighter mt-1 font-bold">
                            {product.category} {product.element !== 'không' ? `• Hệ ${product.element}` : ''}
                          </span>
                      </div>
                  </td>
                  <td className="p-5 text-center">
                    <span className="volam-price text-lg">
                      {formatPrice(product.priceVan, product.priceKD)}
                    </span>
                  </td>
                  <td className="p-5 text-center">
                    <span className={`px-3 py-1 rounded border text-[10px] font-black uppercase tracking-tighter ${
                      product.status === 'available' ? 'bg-green-500/10 text-green-500 border-green-500/20' : 
                      'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
                    }`}>
                      {product.status === 'available' ? 'Đang Rao' : 'Chờ Giao Dịch'}
                    </span>
                  </td>
                  <td className="p-5">
                      {product.buyer ? (
                          <div className="flex flex-col gap-1">
                              <div className="text-[#fbbf24]/80 font-black italic text-sm">@{product.buyer.username}</div>
                              <a href={`https://zalo.me/${product.buyer.zalo}`} target="_blank" rel="noreferrer" className="text-blue-400 flex items-center gap-1.5 hover:text-blue-300 transition-colors text-xs font-bold">
                                  <MessageSquare size={14}/> Nhắn Zalo
                              </a>
                          </div>
                      ) : (
                          <span className="text-gray-600 italic text-xs">Đang tìm khách...</span>
                      )}
                  </td>
                  <td className="p-5">
                    <div className="flex justify-center gap-3">
                      {product.status === 'pending' && (
                        <>
                          <button onClick={() => handleConfirmAction(product._id, 'confirm')} className="p-2.5 bg-green-600 text-white rounded shadow-lg hover:bg-green-500 transition-all hover:scale-110 active:scale-95" title="Xác nhận đã bán">
                            <Check size={20} />
                          </button>
                          <button onClick={() => handleConfirmAction(product._id, 'cancel')} className="p-2.5 bg-red-600 text-white rounded shadow-lg hover:bg-red-500 transition-all hover:scale-110 active:scale-95" title="Hủy & Rao lại">
                            <X size={20} />
                          </button>
                        </>
                      )}
                      {product.status === 'available' && (
                          <span className="text-[10px] text-gray-500 italic opacity-50 uppercase font-bold tracking-widest">Đang Niêm Yết</span>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {products.length === 0 && (
            <div className="p-20 text-center flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center text-4xl text-gray-700 italic font-black">?</div>
                <p className="text-gray-500 font-bold italic text-xl">Kho đồ của huynh đài hiện đang trống rỗng...</p>
                <button className="text-yellow-600 hover:text-yellow-500 underline text-sm">Đăng bán báu vật ngay</button>
            </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
