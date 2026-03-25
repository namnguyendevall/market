const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    priceVan: { type: Number, default: null },
    priceKD: { type: Number, default: null },
    category: { 
        type: String, 
        enum: ['vũ khí tầm xa', 'vũ khí cận chiến', 'áo', 'quần', 'nón', 'đai', 'bao tay', 'nhẫn', 'ngọc bội', 'giày', 'dây chuyền', 'ấn', 'văn sức', 'khác'],
        required: true 
    },
    gender: { 
        type: String, 
        enum: ['nam', 'nữ', 'tất cả'], 
        default: 'tất cả' 
    },
    element: { 
        type: String, 
        enum: ['kim', 'mộc', 'thủy', 'hỏa', 'thổ', 'không'], 
        default: 'không' 
    },
    image: { type: String }, // Base64 or URL
    seller: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    buyer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    status: { 
        type: String, 
        enum: ['available', 'pending', 'sold'], 
        default: 'available' 
    }
}, { timestamps: true });

module.exports = mongoose.model('Product', ProductSchema);
