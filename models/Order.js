import mongoose from 'mongoose';


const OrderSchema = new mongoose.Schema({
user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
items: [{ product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' }, qty: Number, price: Number }],
total: Number,
status: { type: String, default: 'pending' },
paymentIntentId: String,
createdAt: { type: Date, default: Date.now }
});


export default mongoose.models.Order || mongoose.model('Order', OrderSchema);