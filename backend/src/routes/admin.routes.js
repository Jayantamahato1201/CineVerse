import express from 'express';
import multer from 'multer';
import auth from '../middleware/auth.middleware.js';
import admin from '../middleware/admin.middleware.js';
import {uploadMovie} from '../controllers/admin.controller.js';

const upload = multer({dest:'uploads/'});
const router = express.Router();
router.post('/upload',auth,admin,upload.single('video'),uploadMovie);
export default router;
