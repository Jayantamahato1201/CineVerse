export const subscribe = async(req,res)=>{
const url = await createCheckout(req.user.email);
res.json({url});
};