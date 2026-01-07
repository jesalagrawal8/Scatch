import axios from "axios";

const api = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    console.log("🚀 [API] Outgoing request:", {
      method: config.method?.toUpperCase(),
      url: config.url,
      baseURL: config.baseURL,
      fullURL: config.baseURL + config.url,
      hasToken: !!token,
      tokenPreview: token ? token.substring(0, 20) + "..." : "none",
    });

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error("❌ [API] Request interceptor error:", error);
    return Promise.reject(error);
  }
);

// Add response interceptor for debugging
api.interceptors.response.use(
  (response) => {
    console.log("✅ [API] Response received:", {
      status: response.status,
      url: response.config.url,
      dataPreview: response.data
        ? JSON.stringify(response.data).substring(0, 100)
        : "empty",
    });
    return response;
  },
  (error) => {
    console.error("❌ [API] Response error:", {
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      url: error.config?.url,
      data: error.response?.data,
    });
    return Promise.reject(error);
  }
);

// Customer API
export const customerAPI = {
  register: (data) => api.post("/customers/register", data),
  login: (data) => api.post("/customers/login", data),
  getProfile: () => api.get("/customers/profile"),
  updateProfile: (data) => api.put("/customers/profile", data),
  getOrders: () => api.get("/customers/orders"),
};

// Bag API
export const bagAPI = {
  getAll: (params) => api.get("/bags", { params }),
  getById: (id) => api.get(`/bags/${id}`),
  getCategories: () => api.get("/bags/meta/categories"),
};

// Order API
export const orderAPI = {
  create: (data) => api.post("/orders", data),
  getAll: (params) => api.get("/orders", { params }),
  getById: (id) => api.get(`/orders/${id}`),
  cancel: (id) => api.patch(`/orders/${id}/cancel`),
  updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
};

// Invoice API
export const invoiceAPI = {
  generate: (orderId) => api.post(`/invoices/generate/${orderId}`),
  getById: (id) => api.get(`/invoices/${id}`),
  download: (id) =>
    api.get(`/invoices/download/${id}`, { responseType: "blob" }),
  getAll: () => api.get("/invoices"),
};

export default api;
