import Movie from '../models/Movie.js';
export const uploadMovie = async (req,res)=>{
const movie = await Movie.create({
title:req.body.title,
description:req.body.description,
genres:req.body.genres?.split(','),
videoPath:req.file.path
});
res.json(movie);
};
