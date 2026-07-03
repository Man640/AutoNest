export const formatPrice = (n) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency", currency: "INR", maximumFractionDigits: 0,
  }).format(n);

export const getSavings = (price, mrp) => mrp - price;
export const getSavingsPct = (price, mrp) => Math.round(((mrp - price) / mrp) * 100);
export const sentenceCase = (str) => str ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() : "";

export const stockStatus = (stock) => {
  if (stock === 0) return { label: "Out of stock", cls: "badge-out" };
  if (stock <= 3)  return { label: `Only ${stock} left`, cls: "badge-low" };
  return                  { label: "In stock", cls: "badge-stock" };
};

export const statusColor = (status) => {
  const map = {
    pending: "#B54708", paid: "#1B6B2F", processing: "#1A56DB",
    shipped: "#6B21A8", delivered: "#1B6B2F", cancelled: "#9B1C1C",
  };
  return map[status] || "#6B7280";
};