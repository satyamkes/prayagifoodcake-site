export const WHATSAPP_NUMBER = (
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918604047066"
).replace(/\D/g, "");

export const CONTACT_PHONE_DISPLAY = "+91 8604047066";

export const INSTAGRAM_HANDLE =
  process.env.NEXT_PUBLIC_INSTAGRAM_HANDLE || "cookwithpushkar";

export const INSTAGRAM_URL =
  process.env.NEXT_PUBLIC_INSTAGRAM_URL ||
  "https://www.instagram.com/cookwithpushkar?evlk=MWJkaGhjcGx1cTl4";

export const INSTAGRAM_KITCHEN_HANDLE = "prayagifoodkitchen";

export const INSTAGRAM_KITCHEN_URL =
  "https://www.instagram.com/prayagifoodkitchen?dmpr=dHo3Z3BtbWl4d2Jl";

export const YOUTUBE_HANDLE = "@prayagifoodkitchen";

export const YOUTUBE_URL =
  "https://youtube.com/@prayagifoodkitchen?si=zMMcZgZf3zhz533c";

export function getWhatsAppHref(customMessage?: string): string | null {
  if (!WHATSAPP_NUMBER) return null;
  const text = encodeURIComponent(
    customMessage ||
      "Namaste PrayagiFood Cakes! I would like to inquire about a custom cake preorder in Prayagraj."
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
