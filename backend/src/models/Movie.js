import mongoose from 'mongoose';
const schema = new mongoose.Schema({
title: String,
description: String,
genres: [String],
poster: String,
videoPath: String,
type: {type:String, default:'movie'}
});
export default mongoose.model('Movie', schema);