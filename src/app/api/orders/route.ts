import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { preorderFormSchema } from "@/lib/validations";
import { getRazorpayClient, isRazorpayConfigured } from "@/lib/razorpay";
import {
  sendOrderConfirmationEmail,
  sendOrderSms,
} from "@/lib/notifications";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const orders = await prisma.order.findMany({
      include: {
        customer: true,
        cake: {
          include: {
            category: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ orders });
  } catch (error) {
    console.error("GET /api/orders error:", error);
    return NextResponse.json(
      { error: "Failed to load orders" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = preorderFormSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const cake = await prisma.cake.findUnique({
      where: { id: data.cakeId },
    });

    if (!cake || !cake.isAvailable) {
      return NextResponse.json(
        { error: "Selected cake is currently unavailable" },
        { status: 404 }
      );
    }

    const totalAmount = Math.round(cake.price * data.weightKg);
    const payableAmount =
      data.paymentType === "DEPOSIT"
        ? Math.round(totalAmount * 0.5)
        : totalAmount;

    // Guest checkout: reuse existing customer record by phone (and email if provided) or create a new one
    let customer = await prisma.customer.findFirst({
      where: {
        phone: data.customerPhone,
        ...(data.customerEmail ? { email: data.customerEmail } : {}),
      },
    });

    if (!customer) {
      customer = await prisma.customer.create({
        data: {
          name: data.customerName,
          email: data.customerEmail || "",
          phone: data.customerPhone,
        },
      });
    }

    let razorpayOrderId: string | null = null;
    const razorpayReady = isRazorpayConfigured();

    if (razorpayReady) {
      const razorpay = getRazorpayClient();
      const rpOrder = await razorpay.orders.create({
        amount: payableAmount * 100, // paise
        currency: "INR",
        receipt: `sangam_${Date.now()}`,
        notes: {
          cakeName: cake.name,
          customerName: data.customerName,
          paymentType: data.paymentType,
        },
      });
      razorpayOrderId = rpOrder.id;
    }

    const order = await prisma.order.create({
      data: {
        customerId: customer.id,
        cakeId: cake.id,
        preorderDate: new Date(data.preorderDate),
        deliveryArea: data.deliveryArea,
        deliveryAddress: data.deliveryAddress,
        flavor: data.flavor,
        weightKg: data.weightKg,
        isEggless: data.isEggless,
        customMessage: data.customMessage || null,
        paymentType: data.paymentType,
        totalAmount,
        amountPaid: 0,
        razorpayOrderId,
        paymentStatus: "PENDING",
        status: "PENDING",
      },
      include: {
        customer: true,
        cake: true,
      },
    });

    // If Razorpay is not yet configured in environment, send preorder received notifications right away
    if (!razorpayReady) {
      await Promise.allSettled([
        sendOrderConfirmationEmail({
          orderId: order.id,
          customerName: customer.name,
          customerEmail: customer.email,
          customerPhone: customer.phone,
          cakeName: cake.name,
          flavor: order.flavor,
          weightKg: order.weightKg,
          isEggless: order.isEggless,
          preorderDate: order.preorderDate,
          deliveryArea: order.deliveryArea,
          deliveryAddress: order.deliveryAddress,
          totalAmount: order.totalAmount,
          amountPaid: order.amountPaid,
          paymentStatus: order.paymentStatus,
        }),
        sendOrderSms({
          orderId: order.id,
          customerName: customer.name,
          customerEmail: customer.email,
          customerPhone: customer.phone,
          cakeName: cake.name,
          flavor: order.flavor,
          weightKg: order.weightKg,
          isEggless: order.isEggless,
          preorderDate: order.preorderDate,
          deliveryArea: order.deliveryArea,
          deliveryAddress: order.deliveryAddress,
          totalAmount: order.totalAmount,
          amountPaid: order.amountPaid,
          paymentStatus: order.paymentStatus,
        }),
      ]);
    }

    return NextResponse.json(
      {
        orderId: order.id,
        totalAmount,
        payableAmount,
        razorpayConfigured: razorpayReady,
        razorpayOrderId,
        razorpayKeyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || null,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("POST /api/orders error:", error);
    return NextResponse.json(
      { error: "Failed to place preorder" },
      { status: 500 }
    );
  }
}
