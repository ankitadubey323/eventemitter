import express from 'express';
import { registerUser, getNotifications } from '../controllers/usercontroller.js';

const router = express.Router();

router.post('/register', registerUser);
router.get('/notifications', getNotifications);

export default router;