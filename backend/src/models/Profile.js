import mongoose from 'mongoose';
const schema = new mongoose.Schema({
userId: { type: mongoose.Schema.Types.ObjectId, ref:'User' },
name: String,
avatar: String
});
export default mongoose.model('Profile', schema);