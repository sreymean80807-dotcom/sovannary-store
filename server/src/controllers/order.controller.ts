import { Request, Response } from 'express';
import Order from '../models/Order';
import Product from '../models/Product';
import Inventory from '../models/Inventory';
import { sendOrderToTelegram } from '../services/telegram.service';

export const createOrder = async (req: Request, res: Response) => {
  const { customerName, customerPhone, items } = req.body;
  try {
    let total = 0;
    const orderItems = await Promise.all(
      items.map(async (item: any) => {
        const product = await Product.findByPk(item.productId);
        if (!product) throw new Error(`Product ${item.productId} not found`);
        if (!product.isAvailable) throw new Error(`Product ${product.name} is not available`);
        total += product.price * item.quantity;
        return {
          productId: product.id,
          name: product.name,
          price: product.price,
          quantity: item.quantity,
        };
      })
    );

    const order = await Order.create({
      customerName,
      customerPhone,
      items: orderItems,
      total,
      status: 'pending',
    });

    await Promise.all(
      items.map(async (item: any) => {
        const inventory = await Inventory.findOne({
          where: { productId: item.productId },
        });
        if (inventory) {
          inventory.quantity -= item.quantity;
          await inventory.save();
        }
      })
    );

    await sendOrderToTelegram(order);
    res.status(201).json({ message: 'Order created successfully', orderId: order.id });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

export const getOrders = async (req: Request, res: Response) => {
  try {
    const orders = await Order.findAll({
      order: [['createdAt', 'DESC']],
      include: [{ model: Product, as: 'items' }],
    });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch orders' });
  }
};

export const getOrder = async (req: Request, res: Response) => {
  try {
    const order = await Order.findByPk(req.params.id);
    if (!order) return res.status(404).json({ error: 'Order not found' });
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch order' });
  }
};

export const updateOrderStatus = async (req: Request, res: Response) => {
  try {
    const { status } = req.body;
    const [updated] = await Order.update({ status }, {
      where: { id: req.params.id },
    });
    if (!updated) return res.status(404).json({ error: 'Order not found' });
    const order = await Order.findByPk(req.params.id);
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update order status' });
  }
};
