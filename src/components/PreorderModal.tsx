"use client";

import { useEffect, useMemo, useState } from "react";
import {
  X,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  MessageCircle,
} from "lucide-react";
import { PRAYAGRAJ_AREAS, preorderFormSchema } from "@/lib/validations";
import { getWhatsAppHref } from "@/lib/constants";
import { COPY, useLanguage } from "@/lib/i18n";

export interface CakeItem {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  imageUrl: string;
  isEgglessAvailable: boolean;
  category: {
    id: string;
    name: string;
    slug: string;
  };
}

export interface CheckoutSelection {
  cakeId: string;
  flavor: string;
  weightKg: number;
  isEggless: boolean;
  customMessage: string;
  estimatedPriceOverride?: number;
}

interface PreorderModalProps {
  isOpen: boolean;
  onClose: () => void;
  cakes: CakeItem[];
  selection: CheckoutSelection;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
    };
  }
}

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

function getDefaultPreorderDate(): string {
  const tomorrow = new Date(Date.now() + 26 * 60 * 60 * 1000);
  return tomorrow.toISOString().slice(0, 16);
}

export function PreorderModal({
  isOpen,
  onClose,
  cakes,
  selection,
}: PreorderModalProps) {
  const { lang } = useLanguage();
  const t = COPY[lang].modal;

  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [preorderDate, setPreorderDate] = useState(getDefaultPreorderDate);
  const [deliveryArea, setDeliveryArea] = useState<string>(PRAYAGRAJ_AREAS[0]);
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [paymentType, setPaymentType] = useState<"DEPOSIT" | "FULL">("DEPOSIT");

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [successInfo, setSuccessInfo] = useState<{
    orderId: string;
    totalAmount: number;
    paidAmount: number;
    paymentStatus: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setErrors({});
    setServerError(null);
    setSuccessInfo(null);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  const activeCake = useMemo(
    () => cakes.find((c) => c.id === selection.cakeId) || cakes[0],
    [cakes, selection.cakeId]
  );

  const estimatedTotal =
    selection.estimatedPriceOverride ??
    (activeCake ? Math.round(activeCake.price * selection.weightKg) : 0);

  const payableNow =
    paymentType === "DEPOSIT"
      ? Math.round(estimatedTotal * 0.5)
      : estimatedTotal;

  if (!isOpen) return null;

  const whatsappHref = getWhatsAppHref(
    activeCake
      ? `Namaste PrayagiFood Cakes! I'd like to preorder "${activeCake.name}" (${selection.weightKg} kg, ${selection.flavor}, ${selection.isEggless ? "Eggless" : "Classic"}) for delivery in ${deliveryArea}, Prayagraj.`
      : undefined
  );

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrors({});
    setServerError(null);
    setSuccessInfo(null);

    const payload = {
      customerName,
      customerEmail: "",
      customerPhone,
      cakeId: activeCake?.id || selection.cakeId,
      preorderDate,
      deliveryArea,
      deliveryAddress,
      flavor: selection.flavor,
      weightKg: selection.weightKg,
      isEggless: selection.isEggless,
      customMessage: selection.customMessage,
      paymentType,
    };

    const parsed = preorderFormSchema.safeParse(payload);
    if (!parsed.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || "form");
        if (!fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = await res.json();
      if (!res.ok) {
        setServerError(data.error || "Could not create preorder. Please try again.");
        setSubmitting(false);
        return;
      }

      if (data.razorpayConfigured && data.razorpayOrderId && data.razorpayKeyId) {
        const loaded = await loadRazorpayScript();
        if (!loaded || !window.Razorpay) {
          setServerError(
            "Payment gateway script failed to load. Your preorder is saved, please complete payment via WhatsApp or retry."
          );
          setSubmitting(false);
          return;
        }

        const rzp = new window.Razorpay({
          key: data.razorpayKeyId,
          amount: data.payableAmount * 100,
          currency: "INR",
          name: "PrayagiFood Cakes",
          description: `${activeCake?.name || "Custom Cake"} (${paymentType === "DEPOSIT" ? "50% Preorder Deposit" : "Full Payment"})`,
          order_id: data.razorpayOrderId,
          prefill: {
            name: customerName,
            contact: customerPhone,
          },
          theme: {
            color: "#6B213A",
          },
          config: {
            display: {
              blocks: {
                upi: {
                  name: "Pay via UPI",
                  instruments: [{ method: "upi" }],
                },
              },
              sequence: ["block.upi"],
              preferences: {
                show_default_blocks: true,
              },
            },
          },
          handler: async (response: {
            razorpay_order_id: string;
            razorpay_payment_id: string;
            razorpay_signature: string;
          }) => {
            const verifyRes = await fetch("/api/payments/verify", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                orderId: data.orderId,
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
              }),
            });

            if (verifyRes.ok) {
              setSuccessInfo({
                orderId: data.orderId,
                totalAmount: data.totalAmount,
                paidAmount: data.payableAmount,
                paymentStatus: "PAID",
              });
            } else {
              setServerError(
                "Payment received, but verification failed. Please share your Order ID on WhatsApp."
              );
            }
            setSubmitting(false);
          },
        });

        rzp.open();
      } else {
        setSuccessInfo({
          orderId: data.orderId,
          totalAmount: data.totalAmount,
          paidAmount: 0,
          paymentStatus: "PENDING (Awaiting UPI/Razorpay setup)",
        });
        setSubmitting(false);
      }
    } catch {
      setServerError("Network error while submitting preorder.");
      setSubmitting(false);
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-3xl border border-[#E6D9DD] bg-white p-5 text-espresso-deep shadow-card dark:border-gold/20 dark:bg-[#0F0B0E] dark:text-[#F7F1F3] sm:rounded-3xl sm:p-7">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-gold/25 pb-4 dark:border-gold/15">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-terracotta dark:text-gold">
              {t.eyebrow}
            </p>
            <h3
              id="checkout-modal-title"
              className="mt-1 font-serif text-2xl font-semibold text-maroon dark:text-gold-light"
            >
              {t.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.closeLabel}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-full border border-gold/40 text-espresso-deep hover:bg-cream-dark dark:border-gold/25 dark:text-[#F4E8D8] dark:hover:bg-[#312125]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Selected Cake Summary */}
        <div className="mt-4 rounded-2xl border border-gold/30 bg-cream p-3.5 text-xs dark:border-gold/20 dark:bg-[#160E10]">
          <div className="flex items-center justify-between gap-2">
            <span className="font-serif text-base font-semibold text-maroon dark:text-gold-light">
              {activeCake?.name || "Custom Cake"}
            </span>
            <span className="font-semibold text-terracotta dark:text-gold">
              ₹{estimatedTotal}
            </span>
          </div>
          <p className="mt-1 text-espresso-deep/75 dark:text-[#F4E8D8]/75">
            {selection.weightKg} kg · {selection.flavor} ·{" "}
            {selection.isEggless ? t.eggless : t.classic}
          </p>
          {selection.customMessage && (
            <p className="mt-1 italic text-espresso-deep/70 dark:text-[#F4E8D8]/70">
              {selection.customMessage}
            </p>
          )}
        </div>

        {successInfo && (
          <div className="mt-4 rounded-2xl border border-emerald-700/30 bg-emerald-50 p-4 text-sm text-emerald-950">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div>
                <p className="font-semibold">
                  {t.confirmedTitle}
                  {successInfo.orderId.slice(-6).toUpperCase()}
                </p>
                <p className="mt-1 text-xs">
                  Total: ₹{successInfo.totalAmount} · Paid: ₹
                  {successInfo.paidAmount} ({successInfo.paymentStatus}).
                </p>
              </div>
            </div>
          </div>
        )}

        {serverError && (
          <div className="mt-4 flex items-start gap-3 rounded-2xl border border-red-700/30 bg-red-50 p-3.5 text-xs text-red-900">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" />
            <p>{serverError}</p>
          </div>
        )}

        {/* Compact 4-Field Form */}
        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="modal-name"
                className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/80 dark:text-[#F4E8D8]/85"
              >
                {t.nameLabel}
              </label>
              <input
                id="modal-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder={t.namePlaceholder}
                className="mt-1 w-full rounded-xl border border-gold/40 bg-cream px-3 py-2.5 text-base text-espresso-deep focus:border-maroon focus:outline-none dark:border-gold/25 dark:bg-[#160E10] dark:text-[#F4E8D8] dark:focus:border-gold sm:text-sm"
              />
              {errors.customerName && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {errors.customerName}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="modal-phone"
                className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/80 dark:text-[#F4E8D8]/85"
              >
                {t.phoneLabel}
              </label>
              <input
                id="modal-phone"
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder={t.phonePlaceholder}
                className="mt-1 w-full rounded-xl border border-gold/40 bg-cream px-3 py-2.5 text-base text-espresso-deep focus:border-maroon focus:outline-none dark:border-gold/25 dark:bg-[#160E10] dark:text-[#F4E8D8] dark:focus:border-gold sm:text-sm"
              />
              {errors.customerPhone && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {errors.customerPhone}
                </p>
              )}
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="modal-date"
                className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/80 dark:text-[#F4E8D8]/85"
              >
                {t.dateLabel}
              </label>
              <input
                id="modal-date"
                type="datetime-local"
                value={preorderDate}
                onChange={(e) => setPreorderDate(e.target.value)}
                className="mt-1 w-full rounded-xl border border-gold/40 bg-cream px-3 py-2.5 text-base text-espresso-deep focus:border-maroon focus:outline-none dark:border-gold/25 dark:bg-[#160E10] dark:text-[#F4E8D8] dark:focus:border-gold sm:text-sm"
              />
              {errors.preorderDate && (
                <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                  {errors.preorderDate}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="modal-area"
                className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/80 dark:text-[#F4E8D8]/85"
              >
                {t.areaLabel}
              </label>
              <select
                id="modal-area"
                value={deliveryArea}
                onChange={(e) => setDeliveryArea(e.target.value)}
                className="mt-1 w-full rounded-xl border border-gold/40 bg-cream px-3 py-2.5 text-base text-espresso-deep focus:border-maroon focus:outline-none dark:border-gold/25 dark:bg-[#160E10] dark:text-[#F4E8D8] dark:focus:border-gold sm:text-sm"
              >
                {PRAYAGRAJ_AREAS.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="modal-address"
              className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/80 dark:text-[#F4E8D8]/85"
            >
              {t.addressLabel}
            </label>
            <input
              id="modal-address"
              type="text"
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder={t.addressPlaceholder}
              className="mt-1 w-full rounded-xl border border-gold/40 bg-cream px-3 py-2.5 text-base text-espresso-deep focus:border-maroon focus:outline-none dark:border-gold/25 dark:bg-[#160E10] dark:text-[#F4E8D8] dark:focus:border-gold sm:text-sm"
            />
            {errors.deliveryAddress && (
              <p className="mt-1 text-xs text-red-600 dark:text-red-400">
                {errors.deliveryAddress}
              </p>
            )}
          </div>

          {/* 50% Deposit vs Full Payment */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setPaymentType("DEPOSIT")}
              className={`rounded-xl border p-3 text-left transition ${
                paymentType === "DEPOSIT"
                  ? "border-maroon bg-maroon/5 ring-1 ring-maroon dark:border-gold dark:bg-gold/10 dark:ring-gold"
                  : "border-gold/40 bg-cream dark:border-gold/25 dark:bg-[#160E10]"
              }`}
            >
              <p className="text-xs font-semibold text-maroon dark:text-gold-light">
                {t.depositTitle}
              </p>
              <p className="text-[11px] text-espresso-deep/75 dark:text-[#F4E8D8]/75">
                {t.depositSubPrefix}
                {Math.round(estimatedTotal * 0.5)} {t.depositSubSuffix}
              </p>
            </button>
            <button
              type="button"
              onClick={() => setPaymentType("FULL")}
              className={`rounded-xl border p-3 text-left transition ${
                paymentType === "FULL"
                  ? "border-maroon bg-maroon/5 ring-1 ring-maroon dark:border-gold dark:bg-gold/10 dark:ring-gold"
                  : "border-gold/40 bg-cream dark:border-gold/25 dark:bg-[#160E10]"
              }`}
            >
              <p className="text-xs font-semibold text-maroon dark:text-gold-light">
                {t.fullTitle}
              </p>
              <p className="text-[11px] text-espresso-deep/75 dark:text-[#F4E8D8]/75">
                {t.depositSubPrefix}
                {estimatedTotal} {t.depositSubSuffix}
              </p>
            </button>
          </div>

          <button
            type="submit"
            disabled={submitting || cakes.length === 0}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-maroon px-6 py-3 text-sm font-semibold text-cream shadow-sm transition hover:bg-maroon-dark disabled:opacity-60 dark:bg-gold dark:text-espresso-deep dark:hover:bg-gold-light"
          >
            <CreditCard className="h-4 w-4" />
            {submitting
              ? t.processing
              : `${t.payBtnPrefix}${payableNow} ${t.payBtnSuffix}`}
          </button>

          {whatsappHref && (
            <div className="pt-1 text-center">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-terracotta hover:underline dark:text-gold-light"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                {t.whatsappFallback}
              </a>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
