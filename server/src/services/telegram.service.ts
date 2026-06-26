import TelegramBot from 'node-telegram-bot-api';
import Order from '../models/Order';

const token = process.env.TELEGRAM_BOT_TOKEN!;
const storeOwnerChatId = process.env.TELEGRAM_STORE_OWNER_CHAT_ID!;
const bot = new TelegramBot(token, { polling: false });

export const sendOrderToTelegram = async (order: Order) => {
  try {
    const itemsText = order.items
      .map((item) => `• ${item.name} (${item.quantity} × $${item.price.toFixed(2)})`)
      .join('\n');

    const message = `🛒 <b>New Order from Sovannary Store!</b>
<b>Order ID:</b> <code>${order.id}</code>
<b>Customer:</b> ${order.customerName || 'Walk-in Customer'}
<b>Phone:</b> ${order.customerPhone || 'N/A'}
<b>Items:</b> ${itemsText}
<b>Total:</b> $${order.total.toFixed(2)}
<b>Time:</b> ${new Date(order.createdAt).toLocaleString()}
🔗 <a href="${process.env.FRONTEND_URL}/admin/orders/${order.id}">View in Admin</a>`;

    const sentMessage = await bot.sendMessage(storeOwnerChatId, message, {
      parse_mode: 'HTML',
      reply_markup: {
        inline_keyboard: [
          [
            {
              text: '✅ Mark as Processing',
              callback_data: `process_${order.id}`,
            },
            {
              text: '❌ Cancel Order',
              callback_data: `cancel_${order.id}`,
            },
          ],
        ],
      },
    });

    order.telegramMessageId = sentMessage.message_id.toString();
    await order.save();
    return sentMessage;
  } catch (error) {
    console.error('Failed to send order to Telegram:', error);
    throw error;
  }
};

export const handleTelegramCallback = async (callbackQuery: TelegramBot.CallbackQuery) => {
  const [action, orderId] = callbackQuery.data!.split('_');
  const chatId = callbackQuery.from.id;

  try {
    const order = await Order.findByPk(orderId);
    if (!order) {
      await bot.answerCallbackQuery(callbackQuery.id, 'Order not found', { show_alert: true });
      return;
    }

    let messageText = '';
    let responseText = '';

    switch (action) {
      case 'process':
        order.status = 'processing';
        messageText = `✅ Order #${order.id} has been marked as processing.`;
        responseText = 'Order status updated to processing!';
        break;
      case 'cancel':
        order.status = 'cancelled';
        messageText = `❌ Order #${order.id} has been cancelled.`;
        responseText = 'Order status updated to cancelled!';
        break;
      default:
        await bot.answerCallbackQuery(callbackQuery.id, 'Invalid action', { show_alert: true });
        return;
    }

    await order.save();
    await bot.editMessageText(messageText, {
      chat_id: chatId,
      message_id: callbackQuery.message!.message_id,
      parse_mode: 'HTML',
    });
    await bot.answerCallbackQuery(callbackQuery.id, responseText);
  } catch (error) {
    console.error('Failed to handle callback:', error);
    await bot.answerCallbackQuery(callbackQuery.id, 'Failed to update order', { show_alert: true });
  }
};
