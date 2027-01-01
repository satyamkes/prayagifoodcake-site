import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { cakeInputSchema } from "@/lib/validations";
import { slugify } from "@/lib/constants";

export async function GET(request: NextRequest) {
  try {
    const categorySlug = request.nextUrl.searchParams.get("category");
    const includeUnavailable =
      request.nextUrl.searchParams.get("all") === "true";

    const cakes = await prisma.cake.findMany({
      where: {
        ...(includeUnavailable ? {} : { isAvailable: true }),
        ...(categorySlug ? { category: { slug: categorySlug } } : {}),
      },
      include: {
        category: {
          select: { id: true, name: true, slug: true },
        },
      },
      orderBy: [{ createdAt: "desc" }],
    });

    return NextResponse.json({ cakes });
  } catch (error) {
    console.error("GET /api/cakes error:", error);
    return NextResponse.json(
      { error: "Failed to load cakes" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = cakeInputSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Validation failed", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const baseSlug = slugify(parsed.data.name);
    const existing = await prisma.cake.findUnique({ where: { slug: baseSlug } });
    const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug;

    const cake = await prisma.cake.create({
      data: {
        name: parsed.data.name,
        slug,
        description: parsed.data.description || null,
        price: parsed.data.price,
        categoryId: parsed.data.categoryId,
        imageUrl: parsed.data.imageUrl,
        isEgglessAvailable: parsed.data.isEgglessAvailable,
        isAvailable: parsed.data.isAvailable,
      },
      include: {
        category: {
          select: { id: true, name: true, slug: true },
        },
      },
    });

    return NextResponse.json({ cake }, { status: 201 });
  } catch (error) {
    console.error("POST /api/cakes error:", error);
    return NextResponse.json(
      { error: "Failed to create cake" },
      { status: 500 }
    );
  }
}
