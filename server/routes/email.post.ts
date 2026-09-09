import {
  otpEmail,
  accountCreatedEmail,
  accountDeletedEmail,
  orderReceivedEmail,
  paymentReceivedEmail,
  orderDeliveredEmail,
  orderCancelledEmail,
} from "../utils/email";

const generateOTP = () => {
  const otp = Math.floor(100000 + Math.random() * 900000);
  return otp.toString().slice(0, 6);
};

export default defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { email, name, why, ...rest } = body;

  let subject = "";
  let html = "";
  let otp = "";

  switch (why?.toUpperCase()) {
    case "OTP": {
    otp = generateOTP();
      // TODO: store `otp` against `email` with a short expiry (Redis/DB)
      ({ subject, html } = otpEmail({ name, otp, expiresInMinutes: 5 }));
      break;
    }

    case "ACCOUNT_CREATED": {
      ({ subject, html } = accountCreatedEmail({ name }));
      break;
    }

    case "ACCOUNT_DELETED": {
      ({ subject, html } = accountDeletedEmail({ name }));
      break;
    }

    case "ORDER_RECEIVED": {
      ({ subject, html } = orderReceivedEmail({
        name,
        orderId: rest.orderId,
        items: rest.items,
        total: rest.total,
      }));
      break;
    }

    case "PAYMENT_RECEIVED": {
      ({ subject, html } = paymentReceivedEmail({
        name,
        orderId: rest.orderId,
        amount: rest.amount,
        method: rest.method,
      }));
      break;
    }

    case "ORDER_DELIVERED": {
      ({ subject, html } = orderDeliveredEmail({
        name,
        orderId: rest.orderId,
      }));
      break;
    }

    case "ORDER_CANCELLED": {
      ({ subject, html } = orderCancelledEmail({
        name,
        orderId: rest.orderId,
        reason: rest.reason,
        refundAmount: rest.refundAmount,
      }));
      break;
    }

    default:
      throw createError({ statusCode: 400, statusMessage: `Unknown email type: ${why}` });
  }

  const { sendMail } = useNodeMailer();

  await sendMail({ to: email, subject, html });

  setResponseStatus(event, 201);
  return { otp: otp, success: true };
});