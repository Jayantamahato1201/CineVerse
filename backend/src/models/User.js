import mongoose from 'mongoose';
const schema = new mongoose.Schema({
email: {type:String, unique:true},
password: String,
role: {type:String, default:'user'}
});
export default mongoose.model('User', schema);