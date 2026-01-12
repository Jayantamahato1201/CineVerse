import { getRecommendations } from '../services/recommendation.service.js';
export const recommend = async (req,res)=>{
const movies = await getRecommendations(req.user.id);
res.json(movies);
};