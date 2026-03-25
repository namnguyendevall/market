const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    zalo: { type: String, required: true }, // Zalo phone number or link
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
