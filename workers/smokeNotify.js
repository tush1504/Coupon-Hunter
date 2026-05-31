import { sendEmailAlert } from '../src/lib/notifications/email.js';
import { sendTelegramAlert } from '../src/lib/notifications/telegram.js';

const payload = {
  restaurantName: 'Smoke Test Kitchen',
  dishName: 'Paneer Tikka Wrap',
  effectivePrice: 149,
  couponCode: 'TEST50',
  discount: 50,
};

async function main() {
  const email = 'arctdarknight1551@gmail.com';
  const chatId = '1693773513';

  await sendEmailAlert(email, payload);
  console.log(`Email sent to ${email}`);

  await sendTelegramAlert(chatId, payload);
  console.log(`Telegram sent to ${chatId}`);
}

main().catch((err) => {
  console.error('Smoke notify failed:', err?.message || err);
  process.exit(1);
});
