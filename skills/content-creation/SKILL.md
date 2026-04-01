---
name: content-creation
description: AI-powered content creation for The Nature Gallery with templates, review workflow, and scheduling.
homepage: https://thenaturegallery.com
metadata:
  {
    "openclaw":
      { "emoji": "📝", "requires": { "env": ["SHOPIFY_SHOP_DOMAIN", "SHOPIFY_ACCESS_TOKEN"] } },
  }
---

# Content Creation Skill

Generate and schedule social media and blog content for The Nature Gallery Shopify store.

## Setup

1. Configure brand voice in `config/brand-voice.json`
2. Set Shopify credentials:
   ```bash
   export SHOPIFY_SHOP_DOMAIN="the-nature-gallery.myshopify.com"
   export SHOPIFY_ACCESS_TOKEN="your-admin-api-access-token"
   ```

## Usage

### Generate Content

```bash
# Generate Instagram post
@agent generate-content productId="prod_123" platform="instagram" type="announcement"

# Generate Blog article
@agent generate-content productId="prod_123" platform="blog" type="educational"

# Generate Email newsletter
@agent generate-content productId="prod_123" platform="email" type="promotion"
```

### Review Workflow

```bash
# Submit for review
@agent submit-review contentId="<draft_id>"

# Approve content
@agent approve-content contentId="<draft_id>"

# Reject with feedback
@agent reject-content contentId="<draft_id>" feedback="Add more hashtags"
```

### Scheduling

```bash
# Schedule approved content
@agent schedule-content contentId="<draft_id>" date="2026-04-15" time="14:00"

# Get optimal posting times
@agent optimal-times platform="instagram"

# Cancel scheduled post
@agent cancel-scheduled postId="<post_id>"
```

### List Content

```bash
# List all drafts
@agent list-content status="draft"

# List pending review
@agent list-content status="pending_review"

# List scheduled posts
@agent list-scheduled
```

## Tools

- `content-generator` - AI-powered content generation with platform templates
- `review-queue` - Human approval workflow
- `content-scheduler` - Optimal posting time management
- `brand-voice` - Brand voice configuration

## Configuration

Brand voice is configured via `config/brand-voice.json`:
- Tone (knowledgeable, passionate, approachable)
- Vocabulary (include/exclude terms)
- Preferred hashtags
- CTA styles
- Emoji usage level

## Examples

**Instagram Post:**
```
📸 Moss Ball Set

🌿 Beautiful live moss balls for aquariums

✨ Key features:
- Perfect for your aquascape
- Live Plants from The Nature Gallery
- Easy to care for

🛒 Link in bio!

#Aquascaping #Terrarium #TheNatureGallery #PlantedTank
```

**Blog Article:**
```
Moss Ball Care Guide: Everything You Need to Know

Introduction
Moss balls (Selaginella braunii) are a stunning addition to any aquascape or terrarium. These lush, green plants bring a touch of forest serenity to your space while being remarkably easy to care for. In this guide, we'll explore why moss balls are perfect for your setup and how to keep them thriving.

Key Benefits
Natural Air Purifier: Moss balls help filter your aquarium water, absorbing nitrates and impurities.
Low Maintenance: Unlike many live plants, moss balls require no special lighting or CO2 supplementation.
Versatile Use: Perfect for aquascapes, terrariums, paludariums, and even desktop decor.
Long-Lasting: With proper care, moss balls can live for years, growing slowly but steadily.
Durable: Can survive in a wide range of temperatures and water conditions.

Care Tips
- Place in low to moderate lighting for best growth
- Keep substrate moist but not waterlogged
- Mist terrariums every 2-3 days
- Avoid direct hot sunlight which can cause browning
- Gently squeeze excess water every few weeks to prevent rot
- Rotate the moss ball occasionally for even growth

Conclusion
Moss balls are an excellent choice for both beginner and experienced plant enthusiasts. Their adaptability, low maintenance requirements, and beautiful appearance make them a standout addition to any planted setup. At The Nature Gallery, we source only the healthiest moss balls to ensure your success. Stop by our store or shop online to add these beautiful plants to your collection today!
```

**Email Newsletter:**
```
Subject: 🌿 New Arrival: Beautiful Live Moss Balls Are Here!

Preheader: Transform your aquarium with these stunning, low-maintenance plants

Body:
Hi {customer_name},

We're excited to announce that our premium moss balls are now in stock! 🌿

These beautiful live plants are perfect for aquascapes, terrariums, and more. Here's what makes them special:

• Natural water filtration
• Zero maintenance requirements  
• Perfect for any skill level

Shop Moss Balls →
{shop_url}

The Nature Gallery
Your Source for Quality Live Plants
```
