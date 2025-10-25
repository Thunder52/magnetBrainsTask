import Stripe from 'stripe';
import Order from '../models/order.js';
import { config } from 'dotenv'
config();

const stripe = new Stripe(process.env.SECRET_KEY);

export const createCheckoutSession = async (req, res) => {
  try {
    const { items, email } = req.body;

    const line_items = items.map(item => ({
      price_data: {
        currency: 'usd',
        product_data: { name: item.product.name },
        unit_amount: item.product.price * 100,
      },
      quantity: item.quantity,
    }));

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      customer_email: email,
      line_items,
      mode: 'payment',
      success_url: `${process.env.FRONTEND_URL}/success?session_id=${checkout_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/failure`,
    });

    res.json({ url: session.url });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: err.message });
  }
};

export const stripeWebhook = async (req, res) => {
  const sig = req.headers['stripe-signature'];
  let event;
  try {
    event = stripe.webhooks.constructEvent(req.body, sig, process.env.SECRET_KEY);
  } catch (err) {
    console.log(err);
    return res.status(400).send(err);
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    await Order.create({
      email: session.customer_email,
      items: [],
      amount: session.amount_total / 100,
      paymentStatus: session.payment_status,
      transactionId: session.payment_intent,
    });
  }

  res.json({ received: true });
};