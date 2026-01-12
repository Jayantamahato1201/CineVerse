router.post('/create', auth, async(req,res)=>{
const p = await Profile.create({userId:req.user.id, name:req.body.name});
res.json(p);
});
router.get('/', auth, async(req,res)=>{
const profiles = await Profile.find({userId:req.user.id});
res.json(profiles);
});
