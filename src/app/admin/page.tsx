import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!session) {
    redirect("/admin/login");
  }

  let categories: Array<{ id: string; name: string; slug: string }> = [];
  let cakes: Array<{
    id: string;
    name: string;
    description: string | null;
    price: number;
    imageUrl: string;
    categoryId: string;
    isEgglessAvailable: boolean;
    isAvailable: boolean;
    category: { id: string; name: string };
  }> = [];
  let orders: Array<{
    id: string;
    preorderDate: string;
    deliveryArea: string | null;
    deliveryAddress: string;
    flavor: string;
    weightKg: number;
    isEggless: boolean;
    customMessage: string | null;
    totalAmount: number;
    amountPaid: number;
    paymentStatus: string;
    status: string;
    customer: { name: string; email: string; phone: string };
    cake: { name: string };
  }> = [];

  try {
    const [dbCategories, dbCakes, dbOrders] = await Promise.all([
      prisma.category.findMany({
        orderBy: { displayOrder: "asc" },
        select: { id: true, name: true, slug: true },
      }),
      prisma.cake.findMany({
        orderBy: { createdAt: "desc" },
        include: { category: { select: { id: true, name: true } } },
      }),
      prisma.order.findMany({
        orderBy: { createdAt: "desc" },
        include: {
          customer: { select: { name: true, email: true, phone: true } },
          cake: { select: { name: true } },
        },
      }),
    ]);

    categories = dbCategories;
    cakes = dbCakes;
    orders = dbOrders.map((o) => ({
      ...o,
      preorderDate: o.preorderDate.toISOString(),
    }));
  } catch (error) {
    console.error("AdminPage DB load error:", error);
  }

  return (
    <AdminDashboard
      initialCategories={categories}
      initialCakes={cakes}
      initialOrders={orders}
    />
  );
}
