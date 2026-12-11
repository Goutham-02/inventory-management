import { Router } from 'express';
import { addItem, listItems } from '../controllers/itemController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', requireAuth, listItems);
router.post('/', requireAuth, addItem);

export default router;
