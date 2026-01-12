import WatchHistory from '../models/WatchHistory.js';
export const saveProgress = async (req,res)=>{
const { movieId, progress } = req.body;
const record = await WatchHistory.findOneAndUpdate(
{ userId: req.user.id, movieId },
{ progress, updatedAt: new Date() },
{ upsert: true, new: true }
);
res.json(record);
};
export const getProgress = async (req,res)=>{
const { movieId } = req.params;
const record = await WatchHistory.findOne({ userId: req.user.id,
movieId });
res.json(record || { progress: 0 });
};
