import Movie from '../models/Movie.js';
export const getMovies = async (req,res)=>{
const movies = await Movie.find();
res.json(movies);
};