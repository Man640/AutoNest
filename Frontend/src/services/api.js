import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("autonest_token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authAPI = {
  register: (data) => api.post("/auth/register", data),
  login:    (data) => api.post("/auth/login", data),
  getMe:    ()     => api.get("/auth/me"),
};

export const vehicleAPI = {
  getAll:    (params)    => api.get("/vehicles", { params }),
  getBrands: ()          => api.get("/vehicles/brands"),
  getById:   (id)        => api.get(`/vehicles/${id}`),
  create:    (data)      => api.post("/vehicles", data),
  update:    (id, data)  => api.put(`/vehicles/${id}`, data),
  delete:    (id)        => api.delete(`/vehicles/${id}`),
};

export const partAPI = {
  getAll:        (params) => api.get("/parts", { params }),
  getCompatible: (params) => api.get("/parts/compatible", { params }),
  getCategories: ()       => api.get("/parts/categories"),
  getById:       (id)     => api.get(`/parts/${id}`),
  create:        (data)   => api.post("/parts", data),
  update:        (id, data) => api.put(`/parts/${id}`, data),
  delete:        (id)     => api.delete(`/parts/${id}`),
};

export const cartAPI = {
  get:       ()          => api.get("/cart"),
  add:       (data)      => api.post("/cart", data),
  updateQty: (id, qty)   => api.put(`/cart/${id}`, { quantity: qty }),
  remove:    (id)        => api.delete(`/cart/${id}`),
  clear:     ()          => api.delete("/cart/clear"),
};

export const orderAPI = {
  place:        (data)       => api.post("/orders", data),
  getMyOrders:  ()           => api.get("/orders/myorders"),
  getById:      (id)         => api.get(`/orders/${id}`),
  pay:          (id)         => api.post(`/orders/${id}/pay`),
  getAll:       (params)     => api.get("/orders", { params }),
  updateStatus: (id, status) => api.put(`/orders/${id}/status`, { status }),
};

export default api;