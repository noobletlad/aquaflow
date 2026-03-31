export interface ProductContext {
  title: string;
  description: string;
  productType: string;
  vendor: string;
  tags: string[];
  images?: { src: string }[];
}

export interface InstagramTemplate {
  caption: string;
  hashtags: string[];
  storyText?: string;
}

export interface TikTokTemplate {
  caption: string;
  hashtags: string[];
  hook: string;
}

export interface BlogTemplate {
  title: string;
  body: string;
  metaDescription: string;
  featuredImage?: string;
}

export interface EmailTemplate {
  subject: string;
  preheader: string;
  body: string;
  cta: string;
}

const DEFAULT_HASHTAGS = [
  '#Aquascaping',
  '#Terrarium',
  '#TheNatureGallery',
  '#PlantedTank',
  '#FishKeeping',
];

function generateHashtags(product: ProductContext): string[] {
  const tags = [...DEFAULT_HASHTAGS];
  product.tags.forEach(tag => {
    const hashtag = `#${tag.charAt(0).toUpperCase() + tag.slice(1)}`;
    if (!tags.includes(hashtag)) {
      tags.push(hashtag);
    }
  });
  return tags.slice(0, 30);
}

export function createInstagramCaption(product: ProductContext): string {
  const hashtags = generateHashtags(product);
  
  return `📸 ${product.title}

🌿 ${product.description}

✨ Key features:
- Perfect for your aquascape
- ${product.productType} from ${product.vendor}
- Easy to care for

🛒 Link in bio!

${hashtags.join(' ')}`;
}

export function createTikTokCaption(product: ProductContext): string {
  const hashtags = generateHashtags(product).slice(0, 5);
  
  return `POV: You discovered the perfect ${product.productType} for your setup 🐠

This ${product.title} is a game changer! 

${hashtags.join(' ')}`;
}

export function createBlogPost(product: ProductContext): BlogTemplate {
  const title = `${product.title} - Complete Guide`;
  
  const body = `# ${product.title} - Complete Guide

## Introduction
Welcome to our comprehensive guide to ${product.title}! As aquascaping and terrarium enthusiasts, we're excited to share everything you need to know about this amazing ${product.productType}.

## Why Choose ${product.title}?
${product.description}

## Key Benefits
- Perfect for aquascaping and terrarium setups
- High-quality ${product.productType} from ${product.vendor}
- Easy to maintain and care for

## Care Tips
1. Provide appropriate lighting
2. Maintain water quality (for aquariums)
3. Monitor temperature ranges

## Conclusion
${product.title} is an excellent choice for both beginners and experienced aquascapers. Shop now at The Nature Gallery!

---

*Shop ${product.title} at The Nature Gallery*`;

  const metaDescription = `Learn all about ${product.title}. Expert care tips, benefits, and setup guide for aquascaping and terrarium enthusiasts. Shop now!`;

  return {
    title,
    body,
    metaDescription,
    featuredImage: product.images?.[0]?.src,
  };
}

export function createEmail(product: ProductContext): EmailTemplate {
  const subject = `🌿 New Arrival: ${product.title} - Shop Now!`;
  const preheader = `Discover the perfect ${product.productType} for your setup. Limited stock available!`;
  const cta = 'Shop Now';
  
  const body = `# Hi there!

We're excited to announce our newest arrival: **${product.title}**!

## ${product.title}
${product.description}

This ${product.productType} is perfect for:
- Aquascaping enthusiasts
- Terrarium setups
- Planted tank hobbyists

🛒 [Shop Now](#)

Best regards,
The Nature Gallery Team

---

Shop more at thenaturegallery.com`;

  return {
    subject,
    preheader,
    body,
    cta,
  };
}

export class PlatformTemplates {
  static instagram(product: ProductContext): InstagramTemplate {
    return {
      caption: createInstagramCaption(product),
      hashtags: generateHashtags(product),
    };
  }

  static tiktok(product: ProductContext): TikTokTemplate {
    return {
      caption: createTikTokCaption(product),
      hashtags: generateHashtags(product).slice(0, 5),
      hook: `POV: You discovered the perfect ${product.productType} for your setup 🐠`,
    };
  }

  static blog(product: ProductContext): BlogTemplate {
    return createBlogPost(product);
  }

  static email(product: ProductContext): EmailTemplate {
    return createEmail(product);
  }
}