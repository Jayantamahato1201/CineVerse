import User from '../models/User.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
export const register = async (req,res)=>{
const hash = await bcrypt.hash(req.body.password,10);
const user = await User.create({email:req.body.email,password:hash});
res.json(user);
};
export const login = async (req,res)=>{
const user = await User.findOne({email:req.body.email});
if(!user) return res.status(400).send('User not found');
const ok = await bcrypt.compare(req.body.password,user.password);
if(!ok) return res.status(400).send('Wrong password');
const token = jwt.sign({id:user._id, role:user.role},
process.env.JWT_SECRET);
res.json({token});
};
