import WatchHistory from '../models/WatchHistory.js';
import Movie from '../models/Movie.js';
export const getRecommendations = async (userId)=>{
const history = await WatchHistory.find({ userId }).populate('movieId');
const genres = history.flatMap(h => h.movieId.genres);
const rec = await Movie.find({ genres: { $in: genres } }).limit(10);
return rec;
};