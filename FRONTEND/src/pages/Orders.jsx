
import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:3000/api/v1";

// Change this key if your application stores the JWT under another name.
const getConfig = () => {
  const token = localStorage.getItem("token");

  return token
    ? { headers: { Authorization: `Bearer ${token}` } }
    : {};
};

const formatMoney = (amount) =>
  `${Number(amount || 0).toLocaleString("en-US")} MAD`;

const inputStyle =
  "w-full rounded-xl border border-white/10 bg-[#111e2d] px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-500";

const statusStyle = (status) => {
  const styles = {
    pending: "bg-yellow-500/10 text-yellow-400",
    confirmed: "bg-blue-500/10 text-blue-400",
    shipped: "bg-purple-500/10 text-purple-400",
    delivered: "bg-green-500/10 text-green-400",
    cancelled: "bg-red-500/10 text-red-400",
    paid: "bg-green-500/10 text-green-400",
    unpaid: "bg-yellow-500/10 text-yellow-400",
    refunded: "bg-red-500/10 text-red-400",
  };

  return styles[status] || "bg-gray-500/10 text-gray-400";
};

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    customer: "",
    paymentMethod: "cash",
    notes: "",
    items: [{ product: "", quantity: 1 }],
  });

  // Fetch orders, products and customers
  const fetchData = async () => {
    try {
      setError("");

      const config = getConfig();

      const [ordersRes, productsRes, customersRes] =
        await Promise.all([
          axios.get(`${API}/orders`, config),
          axios.get(`${API}/products`, config),
          axios.get(`${API}/customers`, config),
        ]);

      setOrders(ordersRes.data.data || []);
      setProducts(productsRes.data.data || []);
      setCustomers(customersRes.data.data || []);
    } catch (err) {
      setError(
        err.response?.data?.msg ||
          err.response?.data?.message ||
          "Failed to load data."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Update a product row
  const updateItem = (index, field, value) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: field === "quantity" ? Number(value) : value,
              ...(field === "product" ? { quantity: 1 } : {}),
            }
          : item
      ),
    }));
  };

  // Add another product row
  const addItem = () => {
    setForm((prev) => ({
      ...prev,
      items: [...prev.items, { product: "", quantity: 1 }],
    }));
  };

  // Remove a product row
  const removeItem = (index) => {
    setForm((prev) => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  };

  // Find product information
  const getProduct = (id) =>
    products.find((product) => product._id === id);

  // Calculate estimated total for the UI only
  const estimatedTotal = form.items.reduce((total, item) => {
    const product = getProduct(item.product);

    return total + (product ? product.price * item.quantity : 0);
  }, 0);

  // Create order
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!form.customer) {
      setError("Please select a customer.");
      return;
    }

    if (form.items.some((item) => !item.product || item.quantity < 1)) {
      setError("Please select products and enter valid quantities.");
      return;
    }

    // Validate available stock, including duplicate product rows
    const quantities = {};

    for (const item of form.items) {
      quantities[item.product] =
        (quantities[item.product] || 0) + item.quantity;
    }

    for (const [productId, quantity] of Object.entries(quantities)) {
      const product = getProduct(productId);

      if (!product || quantity > product.stock) {
        setError(
          `Insufficient stock for ${product?.name || "selected product"}. Available: ${product?.stock ?? 0}.`
        );
        return;
      }
    }

    const orderData = {
      customer: form.customer,
      items: form.items.map((item) => ({
        product: item.product,
        quantity: item.quantity,
      })),
      paymentMethod: form.paymentMethod,
      notes: form.notes,
    };

    try {
      setSubmitting(true);

      await axios.post(`${API}/orders`, orderData, getConfig());

      setSuccess("Order created successfully!");

      setForm({
        customer: "",
        paymentMethod: "cash",
        notes: "",
        items: [{ product: "", quantity: 1 }],
      });

      setShowForm(false);

      // Refresh orders and stock after creation
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.msg ||
          err.response?.data?.message ||
          err.message ||
          "Failed to create order."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // Resolve customer ID to customer name
  const getCustomerName = (customerId) => {
    const id =
      typeof customerId === "object"
        ? customerId?._id
        : customerId;

    return (
      customers.find((customer) => customer._id === id)?.name ||
      "Unknown customer"
    );
  };

  // Resolve product ID to product name
  const getProductName = (productId) => {
    const id =
      typeof productId === "object"
        ? productId?._id
        : productId;

    return (
      products.find((product) => product._id === id)?.name ||
      "Unknown product"
    );
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-cyan-400">
        Loading orders...
      </div>
    );
  }

  return (
    <div className="min-h-screen space-y-7 bg-[#0b1522] p-4 text-white md:p-8">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            Orders
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Manage and track your customer orders.
          </p>
        </div>

        <button
          onClick={() => {
            setShowForm(!showForm);
            setError("");
            setSuccess("");
          }}
          className="rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-[#071522] transition hover:bg-cyan-400"
        >
          {showForm ? "Close Form" : "+ Create Order"}
        </button>
      </div>

      {/* Notifications */}
      {error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-green-500/20 bg-green-500/10 p-4 text-sm text-green-400">
          {success}
        </div>
      )}

      {/* Create Order Form */}
      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-2xl border border-white/10 bg-[#111e2d] p-5 md:p-7"
        >
          <div>
            <h2 className="text-lg font-semibold">Create New Order</h2>
            <p className="mt-1 text-sm text-slate-400">
              Select a customer and add the products they want.
            </p>
          </div>

          {/* Customer */}
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Customer
            </label>

            <select
              required
              value={form.customer}
              onChange={(e) =>
                setForm({ ...form, customer: e.target.value })
              }
              className={inputStyle}
            >
              <option value="">Select a customer</option>

              {customers.map((customer) => (
                <option
                  key={customer._id}
                  value={customer._id}
                >
                  {customer.name} — {customer.phone}
                  {customer.status === "inactive" ? " (Inactive)" : ""}
                </option>
              ))}
            </select>
          </div>

          {/* Products */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Order Items</h3>

              <button
                type="button"
                onClick={addItem}
                className="text-sm font-medium text-cyan-400 hover:text-cyan-300"
              >
                + Add Product
              </button>
            </div>

            {form.items.map((item, index) => {
              const selectedProduct = getProduct(item.product);

              return (
                <div
                  key={index}
                  className="grid grid-cols-1 gap-4 rounded-xl border border-white/10 bg-[#0b1522] p-4 md:grid-cols-[1fr_130px_130px_40px] md:items-end"
                >
                  {/* Product select */}
                  <div>
                    <label className="mb-2 block text-xs text-slate-400">
                      Product
                    </label>

                    <select
                      required
                      value={item.product}
                      onChange={(e) =>
                        updateItem(index, "product", e.target.value)
                      }
                      className={inputStyle}
                    >
                      <option value="">Select product</option>

                      {products
                        .filter((product) => product.stock > 0)
                        .map((product) => {
                          const usedByAnotherRow = form.items.some(
                            (other, i) =>
                              i !== index &&
                              other.product === product._id
                          );

                          return (
                            <option
                              key={product._id}
                              value={product._id}
                              disabled={usedByAnotherRow}
                            >
                              {product.name} — {formatMoney(product.price)}
                              {" "}({product.stock} available)
                            </option>
                          );
                        })}
                    </select>
                  </div>

                  {/* Quantity */}
                  <div>
                    <label className="mb-2 block text-xs text-slate-400">
                      Quantity
                    </label>

                    <input
                      type="number"
                      min="1"
                      max={selectedProduct?.stock || undefined}
                      required
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(index, "quantity", e.target.value)
                      }
                      className={inputStyle}
                    />
                  </div>

                  {/* Subtotal */}
                  <div>
                    <label className="mb-2 block text-xs text-slate-400">
                      Subtotal
                    </label>

                    <div className="rounded-xl border border-white/10 bg-[#111e2d] px-4 py-3 text-sm font-semibold text-cyan-400">
                      {formatMoney(
                        (selectedProduct?.price || 0) * item.quantity
                      )}
                    </div>
                  </div>

                  {/* Remove */}
                  <button
                    type="button"
                    disabled={form.items.length === 1}
                    onClick={() => removeItem(index)}
                    className="rounded-xl px-3 py-3 text-red-400 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-20"
                    title="Remove product"
                  >
                    ✕
                  </button>
                </div>
              );
            })}
          </div>

          {/* Payment Method */}
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Payment Method
            </label>

            <select
              value={form.paymentMethod}
              onChange={(e) =>
                setForm({ ...form, paymentMethod: e.target.value })
              }
              className={inputStyle}
            >
              <option value="cash">Cash</option>
              <option value="card">Card</option>
              <option value="bank_transfer">Bank Transfer</option>
            </select>
          </div>

          {/* Notes */}
          <div>
            <label className="mb-2 block text-sm text-slate-300">
              Notes (Optional)
            </label>

            <textarea
              rows="3"
              value={form.notes}
              onChange={(e) =>
                setForm({ ...form, notes: e.target.value })
              }
              placeholder="Add order notes..."
              className={inputStyle}
            />
          </div>

          {/* Total */}
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-cyan-500/20 bg-cyan-500/5 p-5">
            <div>
              <p className="text-sm text-slate-400">
                Estimated Order Total
              </p>
              <p className="mt-1 text-2xl font-bold text-cyan-400">
                {formatMoney(estimatedTotal)}
              </p>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-cyan-500 px-6 py-3 font-semibold text-[#071522] transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? "Creating..." : "Create Order"}
            </button>
          </div>

          <p className="text-xs text-slate-500">
            Prices and final totals are calculated and validated by the backend.
          </p>
        </form>
      )}

      {/* Orders Table */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111e2d]">

        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 p-5">
          <div>
            <h2 className="font-semibold">All Orders</h2>
            <p className="mt-1 text-xs text-slate-400">
              {orders.length} orders found
            </p>
          </div>

          <button
            onClick={fetchData}
            className="rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 hover:bg-white/5"
          >
            ↻ Refresh
          </button>
        </div>

        {orders.length === 0 ? (
          <div className="p-12 text-center text-slate-400">
            No orders found.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left text-sm">
              <thead className="bg-[#0b1522] text-xs uppercase text-slate-400">
                <tr>
                  <th className="px-5 py-4">Order ID</th>
                  <th className="px-5 py-4">Customer</th>
                  <th className="px-5 py-4">Products</th>
                  <th className="px-5 py-4">Total</th>
                  <th className="px-5 py-4">Payment</th>
                  <th className="px-5 py-4">Status</th>
                  <th className="px-5 py-4">Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/5">
                {orders.map((order) => (
                  <tr
                    key={order._id}
                    className="transition hover:bg-white/[0.02]"
                  >
                    <td className="px-5 py-4 font-medium text-cyan-400">
                      #{order._id.slice(-6).toUpperCase()}
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-medium text-white">
                        {getCustomerName(order.customer)}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <div className="space-y-1">
                        {order.items.map((item) => (
                          <p
                            key={item._id}
                            className="text-xs text-slate-400"
                          >
                            {getProductName(item.product)}
                            {" "}× {item.quantity}
                          </p>
                        ))}
                      </div>
                    </td>

                    <td className="px-5 py-4 font-semibold text-white">
                      {formatMoney(order.totalAmount)}
                    </td>

                    <td className="px-5 py-4">
                      <div className="space-y-1">
                        <p className="text-slate-300">
                          {order.paymentMethod.replace("_", " ")}
                        </p>
                        <span
                          className={`rounded-full px-2 py-1 text-xs ${statusStyle(order.paymentStatus)}`}
                        >
                          {order.paymentStatus}
                        </span>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${statusStyle(order.status)}`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-xs text-slate-400">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
