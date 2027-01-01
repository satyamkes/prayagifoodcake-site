import { Resend } from "resend";

export interface OrderNotificationPayload {
  orderId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  cakeName: string;
  flavor: string;
  weightKg: number;
  isEggless: boolean;
  preorderDate: Date;
  deliveryArea?: string | null;
  deliveryAddress: string;
  totalAmount: number;
  amountPaid: number;
  paymentStatus: string;
}

export async function sendOrderConfirmationEmail(
  payload: OrderNotificationPayload
): Promise<{ sent: boolean; reason?: string }> {
  if (!payload.customerEmail) {
    return { sent: false, reason: "Customer email not provided" };
  }
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.info(
      `[Email skipped - RESEND_API_KEY not set] Order ${payload.orderId} for ${payload.customerEmail}`
    );
    return { sent: false, reason: "RESEND_API_KEY not configured" };
  }

  const resend = new Resend(apiKey);
  const from = process.env.EMAIL_FROM || "PrayagiFood Cakes <orders@prayagifood.in>";
  const formattedDate = payload.preorderDate.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const html = `
    <div style="font-family: Georgia, serif; background:#F7F2F4; color:#261A1F; padding:32px;">
      <div style="max-width:560px; margin:0 auto; background:#FFFFFF; border:1px solid #C9A26B; border-radius:12px; padding:28px;">
        <p style="text-transform:uppercase; letter-spacing:2px; font-size:12px; color:#A85068; margin:0 0 8px;">PrayagiFood Cakes · Prayagraj</p>
        <h1 style="color:#6B213A; margin:0 0 16px; font-size:24px;">Your Cake Preorder is Received</h1>
        <p style="font-family: sans-serif; font-size:14px; line-height:1.6;">
          Namaste ${payload.customerName},<br/>
          Thank you for choosing <strong>PrayagiFood Cakes</strong>. Chef Pushkar Kumar Kesarwani and our kitchen team have received your preorder details.
        </p>
        <div style="background:#FCF8F9; border-radius:8px; padding:16px; margin:20px 0; font-family: sans-serif; font-size:14px;">
          <p style="margin:4px 0;"><strong>Order ID:</strong> ${payload.orderId}</p>
          <p style="margin:4px 0;"><strong>Cake:</strong> ${payload.cakeName} (${payload.weightKg} kg, ${payload.isEggless ? "Eggless" : "Classic"})</p>
          <p style="margin:4px 0;"><strong>Flavor:</strong> ${payload.flavor}</p>
          <p style="margin:4px 0;"><strong>Delivery Date:</strong> ${formattedDate}</p>
          <p style="margin:4px 0;"><strong>Delivery Address:</strong> ${payload.deliveryArea ? `${payload.deliveryArea}, ` : ""}${payload.deliveryAddress}</p>
          <p style="margin:4px 0;"><strong>Total:</strong> ₹${payload.totalAmount} · <strong>Paid:</strong> ₹${payload.amountPaid} (${payload.paymentStatus})</p>
        </div>
        <p style="font-family: sans-serif; font-size:13px; color:#6B213A; margin:0;">
          Prayagraj · Baked fresh, delivered with care.
        </p>
      </div>
    </div>
  `;

  try {
    await resend.emails.send({
      from,
      to: payload.customerEmail,
      subject: `PrayagiFood Cakes Preorder Confirmation (#${payload.orderId.slice(-6).toUpperCase()})`,
      html,
    });
    return { sent: true };
  } catch (error) {
    console.error("Failed to send confirmation email:", error);
    return { sent: false, reason: "Email provider error" };
  }
}

export async function sendOrderSms(
  payload: OrderNotificationPayload
): Promise<{ sent: boolean; reason?: string }> {
  const provider = (process.env.SMS_PROVIDER || "").toLowerCase();
  if (!provider) {
    return { sent: false, reason: "SMS_PROVIDER not configured" };
  }

  const message = `PrayagiFood Cakes: Preorder #${payload.orderId.slice(-6).toUpperCase()} for ${payload.cakeName} on ${payload.preorderDate.toLocaleDateString("en-IN")} received. Total Rs.${payload.totalAmount}, Paid Rs.${payload.amountPaid}.`;

  try {
    if (provider === "twilio") {
      const sid = process.env.TWILIO_ACCOUNT_SID;
      const token = process.env.TWILIO_AUTH_TOKEN;
      const from = process.env.TWILIO_FROM_NUMBER;
      if (!sid || !token || !from) {
        return { sent: false, reason: "Twilio credentials incomplete" };
      }

      const body = new URLSearchParams({
        To: payload.customerPhone.startsWith("+")
          ? payload.customerPhone
          : `+91${payload.customerPhone.replace(/\D/g, "").slice(-10)}`,
        From: from,
        Body: message,
      });

      const res = await fetch(
        `https://api.twilio.com/2010-04-01/Accounts/${sid}/Messages.json`,
        {
          method: "POST",
          headers: {
            Authorization: `Basic ${Buffer.from(`${sid}:${token}`).toString("base64")}`,
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body,
        }
      );

      if (!res.ok) {
        console.error("Twilio SMS error:", await res.text());
        return { sent: false, reason: "Twilio API error" };
      }
      return { sent: true };
    }

    if (provider === "msg91") {
      const authKey = process.env.MSG91_AUTH_KEY;
      const templateId = process.env.MSG91_TEMPLATE_ID;
      if (!authKey || !templateId) {
        return { sent: false, reason: "MSG91 credentials incomplete" };
      }

      const res = await fetch("https://control.msg91.com/api/v5/flow/", {
        method: "POST",
        headers: {
          authkey: authKey,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          template_id: templateId,
          recipients: [
            {
              mobiles: `91${payload.customerPhone.replace(/\D/g, "").slice(-10)}`,
              order_id: payload.orderId.slice(-6).toUpperCase(),
              cake: payload.cakeName,
            },
          ],
        }),
      });

      if (!res.ok) {
        console.error("MSG91 SMS error:", await res.text());
        return { sent: false, reason: "MSG91 API error" };
      }
      return { sent: true };
    }

    return { sent: false, reason: `Unsupported SMS_PROVIDER: ${provider}` };
  } catch (error) {
    console.error("SMS notification error:", error);
    return { sent: false, reason: "SMS network error" };
  }
}
