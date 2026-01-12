import express from 'express';
import auth from '../middleware/auth.middleware.js';
import { recommend } from '../controllers/recommendation.controller.js';
const router = express.Router();
router.get('/', auth, recommend);
export default router;