"use client";

import { useState } from "react";
import { signOut } from "next-auth/react";
import Link from "next/link";
import { Upload, Plus, Pencil, Trash2, LogOut } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { ORDER_STATUSES, cakeInputSchema } from "@/lib/validations";

interface AdminCategory {
  id: string;
  name: string;
  slug: string;
}

interface AdminCake {
  id: string;
  name: string;
  description: string | null;
  price: number;
  imageUrl: string;
  categoryId: string;
  isEgglessAvailable: boolean;
  isAvailable: boolean;
  category: { id: string; name: string };
}

interface AdminOrder {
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
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  cake: {
    name: string;
  };
}

interface AdminDashboardProps {
  initialCategories: AdminCategory[];
  initialCakes: AdminCake[];
  initialOrders: AdminOrder[];
}

export function AdminDashboard({
  initialCategories,
  initialCakes,
  initialOrders,
}: AdminDashboardProps) {
  const [cakes, setCakes] = useState<AdminCake[]>(initialCakes);
  const [orders, setOrders] = useState<AdminOrder[]>(initialOrders);

  // Cake form state
  const [editingCakeId, setEditingCakeId] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [categoryId, setCategoryId] = useState(initialCategories[0]?.id || "");
  const [price, setPrice] = useState<string>("1200");
  const [imageUrl, setImageUrl] = useState("");
  const [description, setDescription] = useState("");
  const [isEgglessAvailable, setIsEgglessAvailable] = useState(true);
  const [isAvailable, setIsAvailable] = useState(true);

  const [uploading, setUploading] = useState(false);
  const [savingCake, setSavingCake] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  function resetForm() {
    setEditingCakeId(null);
    setName("");
    setCategoryId(initialCategories[0]?.id || "");
    setPrice("1200");
    setImageUrl("");
    setDescription("");
    setIsEgglessAvailable(true);
    setIsAvailable(true);
  }

  function startEdit(cake: AdminCake) {
    setEditingCakeId(cake.id);
    setName(cake.name);
    setCategoryId(cake.categoryId);
    setPrice(String(cake.price));
    setImageUrl(cake.imageUrl);
    setDescription(cake.description || "");
    setIsEgglessAvailable(cake.isEgglessAvailable);
    setIsAvailable(cake.isAvailable);
    setFeedback(null);
    setErrorMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setErrorMsg(null);

    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Image upload failed");
      } else {
        setImageUrl(data.url);
        setFeedback("Image uploaded to Cloudinary.");
      }
    } catch {
      setErrorMsg("Network error during image upload.");
    } finally {
      setUploading(false);
    }
  }

  async function handleSaveCake(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setFeedback(null);

    const parsed = cakeInputSchema.safeParse({
      name,
      categoryId,
      price: Number(price),
      imageUrl,
      description,
      isEgglessAvailable,
      isAvailable,
    });

    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message || "Invalid cake fields");
      return;
    }

    setSavingCake(true);
    try {
      const endpoint = editingCakeId
        ? `/api/cakes/${editingCakeId}`
        : "/api/cakes";
      const method = editingCakeId ? "PATCH" : "POST";

      const res = await fetch(endpoint, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();

      if (!res.ok) {
        setErrorMsg(data.error || "Failed to save cake");
      } else {
        if (editingCakeId) {
          setCakes((prev) =>
            prev.map((c) => (c.id === editingCakeId ? data.cake : c))
          );
          setFeedback(`Updated "${data.cake.name}".`);
        } else {
          setCakes((prev) => [data.cake, ...prev]);
          setFeedback(`Added "${data.cake.name}".`);
        }
        resetForm();
      }
    } catch {
      setErrorMsg("Network error while saving cake.");
    } finally {
      setSavingCake(false);
    }
  }

  async function handleDeleteCake(id: string) {
    setErrorMsg(null);
    setFeedback(null);
    const res = await fetch(`/api/cakes/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) {
      setErrorMsg(data.error || "Could not delete cake.");
      return;
    }
    setCakes((prev) => prev.filter((c) => c.id !== id));
    setFeedback("Cake deleted.");
  }

  async function handleOrderStatusChange(orderId: string, status: string) {
    setErrorMsg(null);
    const res = await fetch(`/api/orders/${orderId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    const data = await res.json();
    if (!res.ok) {
      setErrorMsg(data.error || "Failed to update order status");
      return;
    }
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: data.order.status } : o))
    );
    setFeedback(`Order #${orderId.slice(-6).toUpperCase()} updated to ${status}.`);
  }

  return (
    <div className="min-h-screen bg-cream text-espresso-deep dark:bg-[#160E10] dark:text-[#F4E8D8]">
      <header className="border-b border-gold/30 bg-cream-light px-5 py-4 dark:border-gold/20 dark:bg-[#1E1417] sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-terracotta dark:text-gold">
              PrayagiFood Cakes · Kitchen Admin
            </p>
            <h1 className="font-serif text-2xl font-semibold text-maroon dark:text-gold-light">
              Cakes &amp; Preorders
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link
              href="/"
              className="rounded-full border border-gold/50 px-4 py-2 text-xs font-medium text-espresso-deep hover:bg-cream-dark dark:border-gold/30 dark:text-[#F4E8D8] dark:hover:bg-[#2B1D21]"
            >
              View Storefront
            </Link>
            <button
              type="button"
              onClick={() => signOut({ callbackUrl: "/admin/login" })}
              className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-4 py-2 text-xs font-medium text-cream hover:bg-maroon-dark"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-12 px-5 py-10 sm:px-8">
        {feedback && (
          <div className="rounded-xl border border-emerald-700/30 bg-emerald-50 px-4 py-3 text-sm text-emerald-950">
            {feedback}
          </div>
        )}
        {errorMsg && (
          <div className="rounded-xl border border-red-700/30 bg-red-50 px-4 py-3 text-sm text-red-900">
            {errorMsg}
          </div>
        )}

        {/* Add / Edit Cake Form */}
        <section className="rounded-2xl border border-gold/35 bg-cream-light p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-xl font-semibold text-maroon">
              {editingCakeId ? "Edit Cake" : "Add New Cake"}
            </h2>
            {editingCakeId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-medium text-terracotta hover:underline"
              >
                Cancel Edit
              </button>
            )}
          </div>

          <form onSubmit={handleSaveCake} className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/75">
                Cake Name *
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Hazelnut Praline Crunch"
                className="mt-1 w-full rounded-xl border border-gold/40 bg-cream px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/75">
                Category *
              </label>
              <select
                value={categoryId}
                onChange={(e) => setCategoryId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-gold/40 bg-cream px-3 py-2 text-sm"
              >
                {initialCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/75">
                Price per kg (₹) *
              </label>
              <input
                type="number"
                required
                min={250}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="mt-1 w-full rounded-xl border border-gold/40 bg-cream px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/75">
                Image URL (Cloudinary / S3)
              </label>
              <div className="mt-1 flex gap-2">
                <input
                  type="url"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                  placeholder="https://res.cloudinary.com/..."
                  className="w-full rounded-xl border border-gold/40 bg-cream px-3 py-2 text-sm"
                />
                <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-maroon/40 bg-cream px-3 py-2 text-xs font-medium text-maroon hover:bg-cream-dark">
                  <Upload className="h-3.5 w-3.5" />
                  {uploading ? "..." : "Upload"}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold uppercase tracking-wider text-espresso-deep/75">
                Description
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short description of sponge, frosting, and customization"
                className="mt-1 w-full rounded-xl border border-gold/40 bg-cream px-3 py-2 text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-6 sm:col-span-2">
              <label className="inline-flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={isEgglessAvailable}
                  onChange={(e) => setIsEgglessAvailable(e.target.checked)}
                />
                Eggless Available
              </label>
              <label className="inline-flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={isAvailable}
                  onChange={(e) => setIsAvailable(e.target.checked)}
                />
                Visible on Storefront
              </label>
              <button
                type="submit"
                disabled={savingCake}
                className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-maroon px-6 py-2.5 text-sm font-semibold text-cream hover:bg-maroon-dark disabled:opacity-60"
              >
                <Plus className="h-4 w-4" />
                {savingCake
                  ? "Saving..."
                  : editingCakeId
                  ? "Update Cake"
                  : "Add Cake"}
              </button>
            </div>
          </form>
        </section>

        {/* Cakes Table */}
        <section className="rounded-2xl border border-gold/35 bg-cream-light p-6 shadow-sm">
          <h2 className="font-serif text-xl font-semibold text-maroon">
            Catalog ({cakes.length})
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gold/30 text-xs uppercase tracking-wider text-espresso-deep/65">
                  <th className="py-3 pr-4">Name</th>
                  <th className="py-3 pr-4">Category</th>
                  <th className="py-3 pr-4">Price/kg</th>
                  <th className="py-3 pr-4">Status</th>
                  <th className="py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/20">
                {cakes.map((cake) => (
                  <tr key={cake.id}>
                    <td className="py-3 pr-4 font-medium">{cake.name}</td>
                    <td className="py-3 pr-4 text-xs text-terracotta">
                      {cake.category.name}
                    </td>
                    <td className="py-3 pr-4">₹{cake.price}</td>
                    <td className="py-3 pr-4 text-xs">
                      {cake.isAvailable ? "Active" : "Hidden"}
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => startEdit(cake)}
                        className="mr-3 inline-flex items-center gap-1 text-xs font-medium text-maroon hover:underline"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteCake(cake.id)}
                        className="inline-flex items-center gap-1 text-xs font-medium text-red-700 hover:underline"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {cakes.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="py-6 text-center text-xs text-espresso-deep/60"
                    >
                      No cakes in database yet. Run seed or add your first cake
                      above.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Orders Table */}
        <section className="rounded-2xl border border-gold/35 bg-cream-light p-6 shadow-sm">
          <h2 className="font-serif text-xl font-semibold text-maroon">
            Preorders ({orders.length})
          </h2>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-gold/30 text-xs uppercase tracking-wider text-espresso-deep/65">
                  <th className="py-3 pr-4">Order</th>
                  <th className="py-3 pr-4">Customer</th>
                  <th className="py-3 pr-4">Cake &amp; Details</th>
                  <th className="py-3 pr-4">Delivery</th>
                  <th className="py-3 pr-4">Payment</th>
                  <th className="py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gold/20">
                {orders.map((order) => (
                  <tr key={order.id} className="align-top">
                    <td className="py-3 pr-4 font-mono text-xs">
                      #{order.id.slice(-6).toUpperCase()}
                    </td>
                    <td className="py-3 pr-4">
                      <p className="font-medium">{order.customer.name}</p>
                      <p className="text-xs text-espresso-deep/70">
                        {order.customer.phone}
                      </p>
                    </td>
                    <td className="py-3 pr-4 text-xs">
                      <p className="font-semibold text-maroon">
                        {order.cake.name} ({order.weightKg} kg)
                      </p>
                      <p>
                        {order.flavor} · {order.isEggless ? "Eggless" : "Classic"}
                      </p>
                      {order.customMessage && (
                        <p className="italic text-espresso-deep/75">
                          &ldquo;{order.customMessage}&rdquo;
                        </p>
                      )}
                    </td>
                    <td className="py-3 pr-4 text-xs">
                      <p className="font-medium">
                        {new Date(order.preorderDate).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                      <p className="text-espresso-deep/75">
                        {order.deliveryArea}: {order.deliveryAddress}
                      </p>
                    </td>
                    <td className="py-3 pr-4 text-xs">
                      <p className="font-semibold">
                        ₹{order.amountPaid} / ₹{order.totalAmount}
                      </p>
                      <p className="text-espresso-deep/70">
                        {order.paymentStatus}
                      </p>
                    </td>
                    <td className="py-3">
                      <select
                        aria-label={`Order status for ${order.customer.name}`}
                        value={order.status}
                        onChange={(e) =>
                          handleOrderStatusChange(order.id, e.target.value)
                        }
                        className="rounded-lg border border-gold/40 bg-cream px-2.5 py-1.5 text-xs font-medium"
                      >
                        {ORDER_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr>
                    <td
                      colSpan={6}
                      className="py-6 text-center text-xs text-espresso-deep/60"
                    >
                      No preorders received yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
