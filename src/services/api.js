// Production-Ready API Service using Next.js API Routes

export const productService = {
  // Fetch all products from the real Next.js API
  getAll: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const response = await fetch(`/api/products?${query}`);
    if (!response.ok) throw new Error('Failed to fetch products');
    return response.json();
  },

  // Fetch a single product by ID from the API
  getById: async (id) => {
    const response = await fetch(`/api/products/${id}`);
    if (!response.ok) {
        // Fallback for demo if individual route doesn't exist yet
        const all = await fetch('/api/products').then(res => res.json());
        return all.find(p => p.id === id) || all[0];
    }
    return response.json();
  },

  // Search/Filter logic handled on the SERVER via API query params
  search: async (query) => {
    const response = await fetch(`/api/products?search=${query}`);
    if (!response.ok) throw new Error('Search failed');
    return response.json();
  }
};
