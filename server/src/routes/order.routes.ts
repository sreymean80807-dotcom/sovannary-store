import express from 'express';
import { authenticate, authorize } from '../middlewares/auth.middleware';
import {
  createOrder,
  getOrders,
  getOrder,
  updateOrderStatus,
} from '../controllers/order.controller';

const router = express.Router();

router.post('/', createOrder);
router.get('/', authenticate, authorize(['admin']), getOrders);
router.get('/:id', authenticate, authorize(['admin']), getOrder);
router.put('/:id/status', authenticate, authorize(['admin']), updateOrderStatus);

export default router;
