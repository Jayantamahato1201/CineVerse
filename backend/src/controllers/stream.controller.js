import path from 'path';
export const streamVideo = (req,res)=>{
  const filePath = path.join(process.cwd(),'streams',req.params.file);
  res.sendFile(filePath);
};
