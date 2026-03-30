import { fetch } from 'undici';

interface ShopifyConfig {
  shopDomain: string;
  accessToken: string;
}

export class ShopifyClient {
  private config: ShopifyConfig;

  constructor(config: ShopifyConfig) {
    this.config = config;
  }

  private async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const url = `https://${this.config.shopDomain}/admin/api/2024-01${endpoint}`;
    const response = await fetch(url, {
      ...options,
      headers: {
        'X-Shopify-Access-Token': this.config.accessToken,
        'Content-Type': 'application/json',
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error(`Shopify API error: ${response.status} ${await response.text()}`);
    }

    return response.json();
  }

  async getProducts(limit = 50) {
    const data = await this.request<{ products: any[] }>(`/products.json?limit=${limit}`);
    return data.products;
  }

  async getOrders(status = 'any', limit = 50) {
    const data = await this.request<{ orders: any[] }>(`/orders.json?status=${status}&limit=${limit}`);
    return data.orders;
  }

  async getOrder(orderId: string) {
    const data = await this.request<{ order: any }>(`/orders/${orderId}.json`);
    return data.order;
  }

  async updateOrder(orderId: string, updates: any) {
    const data = await this.request<{ order: any }>(`/orders/${orderId}.json`, {
      method: 'PUT',
      body: JSON.stringify({ order: updates }),
    });
    return data.order;
  }

  async getProduct(productId: string) {
    const data = await this.request<{ product: any }>(`/products/${productId}.json`);
    return data.product;
  }
}
