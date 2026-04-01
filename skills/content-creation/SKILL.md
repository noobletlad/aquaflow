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
Includes structured content with Introduction, Key Benefits, Care Tips, and Conclusion sections.
```
