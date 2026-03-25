import React, { useState, useContext } from 'react';
import api from '../utils/api';
import { AuthContext } from '../App';
import { Upload, DollarSign, Package, FileText } from 'lucide-react';
import { CATEGORIES } from '../utils/constants';
import LoadingOverlay from '../components/LoadingOverlay';
import HeroicModal from '../components/HeroicModal';

const PostProduct = () => {
  const [formData, setFormData] = useState({ 
    name: '', description: '', priceVan: '', priceKD: '', 
    category: CATEGORIES[1], gender: 'tất cả', element: 'không',
    image: '' 
  });
  const [file, setFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [modalConfig, setModalConfig] = useState({ isOpen: false, title: '', message: '', type: 'success' });
  const { token } = useContext(AuthContext);

  const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, image: reader.result }); // For preview
      };
      reader.readAsDataURL(selectedFile);
    } else {
      setFile(null);
      setFormData({ ...formData, image: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.priceVan && !formData.priceKD) {
      setModalConfig({
        isOpen: true,
        title: 'Thiếu Thông Tin',
        message: 'Vui lòng điền ít nhất một loại giá (Vạn hoặc Kim Đỉnh).',
        type: 'error'
      });
      return;
    }

    setIsLoading(true);
    
    try {
      // Direct post to backend. Backend handles Cloudinary upload if it sees a base64 string.
      await api.post('/products', formData);

      setModalConfig({
        isOpen: true,
        title: 'Cơ Nghiệp Hưng Thịnh',
        message: 'Báu vật của huynh đài đã được treo trên Chợ Bang Hội!',
        type: 'success'
      });
      setFormData({ name: '', description: '', priceVan: '', priceKD: '', category: CATEGORIES[1], gender: 'tất cả', element: 'không', image: '' });
      setFile(null);
    } catch (err) {
      setModalConfig({
        isOpen: true,
        title: 'Hành Hiệp Thất Bại',
        message: err.response?.data?.message || 'Có lỗi xảy ra khi truyền tin lên Chợ...',
        type: 'error'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center py-4 sm:py-10 px-2 sm:px-0">
      <LoadingOverlay isLoading={isLoading} message="Đang truyền tin lên Chợ..." />
      <HeroicModal 
        isOpen={modalConfig.isOpen} 
        onClose={() => setModalConfig({ ...modalConfig, isOpen: false })}
        title={modalConfig.title}
        message={modalConfig.message}
        type={modalConfig.type}
      />
      <div className="glass-card p-4 sm:p-8 w-full max-w-2xl">
        <h2 className="text-2xl sm:text-3xl italic heroic-title mb-6 sm:mb-8 text-center uppercase tracking-widest">Rao Bán Báu Vật</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-yellow-500/80 mb-2 uppercase tracking-tighter"><Package size={16}/> Tên Vật Phẩm</label>
              <input 
                type="text" 
                className="input-field" 
                value={formData.name} 
                onChange={(e) => setFormData({...formData, name: e.target.value})} 
                required 
              />
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-yellow-500/80 mb-2 uppercase tracking-tighter"><FileText size={16}/> Phân Loại</label>
                <select 
                  className="input-field"
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  required
                >
                  {['vũ khí tầm xa', 'vũ khí cận chiến', 'áo', 'quần', 'nón', 'đai', 'bao tay', 'nhẫn', 'ngọc bội', 'giày', 'dây chuyền', 'ấn', 'văn sức', 'khác'].map(cat => (
                    <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-yellow-500/80 mb-2 uppercase tracking-tighter">Giới Tính</label>
                <select 
                  className="input-field"
                  value={formData.gender}
                  onChange={(e) => setFormData({...formData, gender: e.target.value})}
                >
                  <option value="tất cả">Tất cả</option>
                  <option value="nam">Nam</option>
                  <option value="nữ">Nữ</option>
                </select>
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-yellow-500/80 mb-2 uppercase tracking-tighter">Ngũ Hành</label>
                <select 
                  className="input-field"
                  value={formData.element}
                  onChange={(e) => setFormData({...formData, element: e.target.value})}
                >
                  <option value="không">Không</option>
                  <option value="kim">Kim</option>
                  <option value="mộc">Mộc</option>
                  <option value="thủy">Thủy</option>
                  <option value="hỏa">Hỏa</option>
                  <option value="thổ">Thổ</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-yellow-500/80 mb-2 uppercase tracking-tighter"><DollarSign size={16}/> Giá Vạn</label>
                <input 
                  type="number" 
                  className="input-field" 
                  placeholder="vạn"
                  value={formData.priceVan} 
                  onChange={(e) => setFormData({...formData, priceVan: e.target.value})} 
                />
                <p className="text-[10px] text-gray-500 mt-1 italic">1000 vạn = 1 kv</p>
              </div>
              <div>
                <label className="flex items-center gap-2 text-sm font-bold text-yellow-500/80 mb-2 uppercase tracking-tighter"><DollarSign size={16}/> Kim Đỉnh</label>
                <input 
                  type="number" 
                  className="input-field" 
                  placeholder="kd"
                  value={formData.priceKD} 
                  onChange={(e) => setFormData({...formData, priceKD: e.target.value})} 
                />
                <p className="text-[10px] text-gray-500 mt-1 italic">10000 kd = 1 vạn kd</p>
              </div>
            </div>
            <div>
              <label className="flex items-center gap-2 text-sm font-bold text-yellow-500/80 mb-2 uppercase tracking-tighter"><FileText size={16}/> Mô Tả Vật Phẩm</label>
              <textarea 
                className="input-field h-32 resize-none" 
                value={formData.description} 
                onChange={(e) => setFormData({...formData, description: e.target.value})} 
                required 
              />
            </div>
          </div>
          
          <div className="space-y-4">
             <label className="flex items-center gap-2 text-sm font-bold text-yellow-500/80 mb-2 uppercase tracking-tighter"><Upload size={16}/> Hình Ảnh</label>
             <div className="glass-card border-dashed border-2 border-gray-600 h-64 flex flex-col justify-center items-center relative overflow-hidden group">
                {formData.image ? (
                    <>
                        <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                        <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity">
                            <span className="text-white text-sm font-bold tracking-widest uppercase">Đổi Ảnh</span>
                            <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                        </label>
                    </>
                ) : (
                    <label className="flex flex-col items-center cursor-pointer">
                        <Upload size={48} className="text-gray-500 mb-2" />
                        <span className="text-yellow-500/80 text-sm font-bold italic">Bấm để tải ảnh báu vật</span>
                        <input type="file" className="hidden" onChange={handleImageChange} accept="image/*" />
                    </label>
                )}
             </div>
             <button type="submit" className="btn-primary w-full h-12 mt-6 text-lg">Đưa Lên Chợ</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PostProduct;
