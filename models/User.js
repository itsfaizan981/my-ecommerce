import mongoose from 'mongoose';


const UserSchema = new mongoose.Schema({
name: String,
email: { type: String, required: true, unique: true },
password: String, // hashed for credentials provider
image: String,
isAdmin: { type: Boolean, default: false },
}, { timestamps: true });


export default mongoose.models.User || mongoose.model('User', UserSchema);