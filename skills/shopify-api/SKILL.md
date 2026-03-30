---
name: shopify-api
description: Interact with Shopify Admin API for The Nature Gallery store.
homepage: https://shopify.dev/docs/api/admin-rest
metadata:
  {
    "openclaw":
      { "emoji": "🛒", "requires": { "env": ["SHOPIFY_SHOP_DOMAIN", "SHOPIFY_ACCESS_TOKEN"] } },
  }
---

# Shopify API Skill

Manage products, orders, and inventory for The Nature Gallery Shopify store.

## Setup

1. Get your Shopify Admin API access token from the Shopify admin panel
2. Set environment variables:

```bash
export SHOPIFY_SHOP_DOMAIN="the-nature-gallery.myshopify.com"
export SHOPIFY_ACCESS_TOKEN="your-admin-api-access-token"
```

## Usage

### Get Products

Fetch products from the store:

```bash
# Get all products (default limit 50)
curl -s -H "X-Shopify-Access-Token: $SHOPIFY_ACCESS_TOKEN" \
  "https://$SHOPIFY_SHOP_DOMAIN/admin/api/2024-01/products.json"

# Get specific number of products
curl -s -H "X-Shopify-Access-Token: $SHOPIFY_ACCESS_TOKEN" \
  "https://$SHOPIFY_SHOP_DOMAIN/admin/api/2024-01/products.json?limit=20"
```

### Get Orders

Fetch orders from the store:

```bash
# Get all orders
curl -s -H "X-Shopify-Access-Token: $SHOPIFY_ACCESS_TOKEN" \
  "https://$SHOPIFY_SHOP_DOMAIN/admin/api/2024-01/orders.json"

# Get unfulfilled orders only
curl -s -H "X-Shopify-Access-Token: $SHOPIFY_ACCESS_TOKEN" \
  "https://$SHOPIFY_SHOP_DOMAIN/admin/api/2024-01/orders.json?status=unfulfilled"
```

### Get Specific Order

```bash
curl -s -H "X-Shopify-Access-Token: $SHOPIFY_ACCESS_TOKEN" \
  "https://$SHOPIFY_SHOP_DOMAIN/admin/api/2024-01/orders/{order_id}.json"
```

### Update Order

Update order tags, notes, or fulfillment status:

```bash
# Add tags to an order
curl -s -X PUT -H "X-Shopify-Access-Token: $SHOPIFY_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"order": {"tags": "Rush,Priority"}}' \
  "https://$SHOPIFY_SHOP_DOMAIN/admin/api/2024-01/orders/{order_id}.json"

# Update order note
curl -s -X PUT -H "X-Shopify-Access-Token: $SHOPIFY_ACCESS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"order": {"note": "Customer requested gift wrapping"}}' \
  "https://$SHOPIFY_SHOP_DOMAIN/admin/api/2024-01/orders/{order_id}.json"
```

## Tools

- `shopify-client` - TypeScript Shopify Admin API wrapper (located at `src/tools/shopify-client.ts`)

## Configuration

Requires environment variables:
- `SHOPIFY_SHOP_DOMAIN` - Your Shopify store domain (e.g., "the-nature-gallery.myshopify.com")
- `SHOPIFY_ACCESS_TOKEN` - Shopify admin API access token

## Examples

```bash
# List recent orders with customer names
curl -s -H "X-Shopify-Access-Token: $SHOPIFY_ACCESS_TOKEN" \
  "https://$SHOPIFY_SHOP_DOMAIN/admin/api/2024-01/orders.json?limit=10" | \
  jq '.orders[] | {order: .order_number, customer: .customer.name, total: .total_price}'

# Find products by title
curl -s -H "X-Shopify-Access-Token: $SHOPIFY_ACCESS_TOKEN" \
  "https://$SHOPIFY_SHOP_DOMAIN/admin/api/2024-01/products.json" | \
  jq '.products[] | select(.title | contains("Terrarium"))'

# Get low inventory products
curl -s -H "X-Shopify-Access-Token: $SHOPIFY_ACCESS_TOKEN" \
  "https://$SHOPIFY_SHOP_DOMAIN/admin/api/2024-01/products.json" | \
  jq '.products[] | select(.variants[].inventory_quantity < 5)'
```

## Notes

- API version: 2024-01
- Rate limits: 40 requests per second (burst to 80)
- The access token provides full admin access - keep it secret!
- Use order IDs (not order numbers) for API calls
