import jwt from 'jsonwebtoken';
export default (req,res,next)=>{
const token = req.headers.authorization?.split(' ')[1];
if(!token) return res.status(401).send('No token');
req.user = jwt.verify(token, process.env.JWT_SECRET);
next();
};
