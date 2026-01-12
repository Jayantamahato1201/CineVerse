import express from 'express';
import auth from '../middleware/auth.middleware.js';
import { saveProgress, getProgress } from '../controllers/history.controller.js';
const router = express.Router();
router.post('/save', auth, saveProgress);
router.get('/:movieId', auth, getProgress);
export default router;
