import express from 'express';
import {createCheckoutSession,stripeWebhook} from '../controller/paymentController.js'
const router=express.Router();

router.post('/create',createCheckoutSession);
router.post('/webhook',stripeWebhook);

export default router;