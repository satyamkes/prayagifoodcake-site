import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyPaymentSchema } from "@/lib/validations";
import { verifyRazorpaySignature } from "@/lib/razorpay";
import {
  sendOrderConfirmationEmail,
  sendOrderSms,
} from "@/lib/notifications";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = verifyPaymentSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payment verification payload" },
        { status: 400 }
      );
    }

    const { orderId, razorpayOrderId, razorpayPaymentId, razorpaySignature } =
      parsed.data;

    const valid = verifyRazorpaySignature({
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    });

    if (!valid) {
      await prisma.order.update({
        where: { id: orderId },
        data: { paymentStatus: "FAILED" },
      });
      return NextResponse.json(
        { error: "Payment signature verification failed" },
        { status: 400 }
      );
    }

    const existing = await prisma.order.findUnique({
      where: { id: orderId },
      include: { customer: true, cake: true },
    });

    if (!existing) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const paidAmount =
      existing.paymentType === "DEPOSIT"
        ? Math.round(existing.totalAmount * 0.5)
        : existing.totalAmount;

    const updated = await prisma.order.update({
      where: { id: orderId },
      data: {
        razorpayPaymentId,
        paymentStatus: "PAID",
        amountPaid: paidAmount,
        status: "CONFIRMED",
      },
      include: { customer: true, cake: true },
    });

    await Promise.allSettled([
      sendOrderConfirmationEmail({
        orderId: updated.id,
        customerName: updated.customer.name,
        customerEmail: updated.customer.email,
        customerPhone: updated.customer.phone,
        cakeName: updated.cake.name,
        flavor: updated.flavor,
        weightKg: updated.weightKg,
        isEggless: updated.isEggless,
        preorderDate: updated.preorderDate,
        deliveryArea: updated.deliveryArea,
        deliveryAddress: updated.deliveryAddress,
        totalAmount: updated.totalAmount,
        amountPaid: updated.amountPaid,
        paymentStatus: updated.paymentStatus,
      }),
      sendOrderSms({
        orderId: updated.id,
        customerName: updated.customer.name,
        customerEmail: updated.customer.email,
        customerPhone: updated.customer.phone,
        cakeName: updated.cake.name,
        flavor: updated.flavor,
        weightKg: updated.weightKg,
        isEggless: updated.isEggless,
        preorderDate: updated.preorderDate,
        deliveryArea: updated.deliveryArea,
        deliveryAddress: updated.deliveryAddress,
        totalAmount: updated.totalAmount,
        amountPaid: updated.amountPaid,
        paymentStatus: updated.paymentStatus,
      }),
    ]);

    return NextResponse.json({ verified: true, order: updated });
  } catch (error) {
    console.error("POST /api/payments/verify error:", error);
    return NextResponse.json(
      { error: "Failed to verify payment" },
      { status: 500 }
    );
  }
}
