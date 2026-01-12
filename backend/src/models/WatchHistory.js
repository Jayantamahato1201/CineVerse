import mongoose from 'mongoose';
const schema = new mongoose.Schema({
userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
movieId: { type: mongoose.Schema.Types.ObjectId, ref: 'Movie' },
progress: Number, // seconds
updatedAt: { type: Date, default: Date.now }
});
schema.index({ userId: 1, movieId: 1 }, { unique: true });
export default mongoose.model('WatchHistory', schema);