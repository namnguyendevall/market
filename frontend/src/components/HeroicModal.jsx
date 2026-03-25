import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, AlertCircle, Info } from 'lucide-react';

const HeroicModal = ({ 
  isOpen, 
  onClose, 
  title, 
  message, 
  type = 'success', 
  onConfirm, 
  confirmText = 'Xác Nhận', 
  cancelText = 'Hủy Bỏ' 
}) => {
  const getIcon = () => {
    switch (type) {
      case 'success': return <Check className="text-green-500 glow-icon" size={48} />;
      case 'error': return <X className="text-red-500 glow-icon" size={48} />;
      case 'warning': return <AlertCircle className="text-yellow-500 glow-icon" size={48} />;
      default: return <Info className="text-blue-500 glow-icon" size={48} />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 modal-overlay flex items-center justify-center p-4 z-[1000]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="heroic-modal p-8 text-center rounded-lg max-w-md w-full border border-amber-900/50"
          >
            <div className="flex justify-center mb-6">
              {getIcon()}
            </div>
            <h2 className="text-3xl volam-title gold-text mb-3 italic uppercase tracking-wider">
              {title}
            </h2>
            <p className="text-gray-300 mb-8 leading-relaxed italic">
              {message}
            </p>
            
            <div className="flex gap-4 justify-center">
              {onConfirm && (
                <button
                  onClick={() => {
                    onConfirm();
                    onClose();
                  }}
                  className="btn-primary flex-1 py-3 text-sm font-black italic"
                >
                  {confirmText}
                </button>
              )}
              <button
                onClick={onClose}
                className={`${onConfirm ? 'bg-slate-800 hover:bg-slate-700 text-gray-300 border border-slate-700' : 'btn-primary'} flex-1 py-3 text-sm font-black italic rounded-sm transition-all`}
              >
                {onConfirm ? cancelText : 'Đã Rõ'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default HeroicModal;
