import { Telegraf } from 'telegraf';

const bot = new Telegraf(process.env.TELEGRAM_BOT_TOKEN);

export async function sendTelegramAlert(chatId, data) {
  const msg = [
    `🔥 <b>Deal Found!</b>`,
    ``,
    `<b>${data.restaurantName}</b>`,
    `${data.dishName}`,
    ``,
    `💰 <b>Rs.${data.effectivePrice}</b>`,
    data.couponCode ? `🏷 Use <code>${data.couponCode}</code> — save Rs.${data.discount}` : '',
    ``,
    `<a href="${process.env.NEXT_PUBLIC_APP_URL}/dashboard">Open Swiggy Coupon Hunt</a>`,
  ].filter(Boolean).join('\n');

  await bot.telegram.sendMessage(chatId, msg, { parse_mode: 'HTML' });
}
