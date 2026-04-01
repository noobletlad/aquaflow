import { randomUUID } from 'crypto';
import { PlatformTemplates, ProductContext } from './platform-templates.js';
import { BrandVoice, loadBrandVoice } from './brand-voice.js';

export type Platform = 'instagram' | 'tiktok' | 'blog' | 'email';
export type ContentType = 'announcement' | 'promotion' | 'educational' | 'story';
export type ContentStatus = 'draft' | 'pending_review' | 'approved' | 'scheduled' | 'published' | 'rejected';

export interface GenerateOptions {
  product: {
    id: string;
    title: string;
    description: string;
    productType: string;
    vendor: string;
    tags: string[];
    images?: { src: string }[];
  };
  platform: Platform;
  type: ContentType;
}

export interface ContentDraft {
  id: string;
  productId: string;
  platform: Platform;
  type: ContentType;
  title?: string;
  body: string;
  hashtags: string[];
  images: string[];
  status: ContentStatus;
  engagementScore: number;
  createdAt: Date;
  updatedAt: Date;
}

function calculateEngagementScore(content: string, platform: Platform, hashtags: string[]): number {
  let score = 50;
  
  if (content.length > 50) score += 10;
  if (content.length > 100) score += 10;
  
  if (hashtags.length >= 5) score += 10;
  if (hashtags.length >= 15) score += 5;
  
  if (platform === 'instagram') {
    if (content.includes('🛒') || content.includes('Link in bio')) score += 10;
  }
  
  if (content.includes('!')) score += 5;
  if (content.includes('✨') || content.includes('🌿')) score += 5;
  
  return Math.min(100, score);
}

export class ContentGenerator {
  private brandVoice: BrandVoice | null = null;

  async initialize(): Promise<void> {
    const config = await loadBrandVoice();
    this.brandVoice = new BrandVoice(config);
  }

  async generate(options: GenerateOptions): Promise<ContentDraft> {
    const { product, platform, type } = options;
    
    const productContext: ProductContext = {
      title: product.title,
      description: product.description,
      productType: product.productType,
      vendor: product.vendor,
      tags: product.tags,
      images: product.images,
    };

    let title: string | undefined;
    let body: string;
    let hashtags: string[];

    switch (platform) {
      case 'instagram': {
        const template = PlatformTemplates.instagram(productContext);
        body = template.caption;
        hashtags = template.hashtags;
        break;
      }
      case 'tiktok': {
        const template = PlatformTemplates.tiktok(productContext);
        body = template.caption;
        hashtags = template.hashtags;
        break;
      }
      case 'blog': {
        const template = PlatformTemplates.blog(productContext);
        title = template.title;
        body = template.body;
        hashtags = [];
        break;
      }
      case 'email': {
        const template = PlatformTemplates.email(productContext);
        title = template.subject;
        body = template.body;
        hashtags = [];
        break;
      }
    }

    if (this.brandVoice) {
      const vocabulary = this.brandVoice.getVocabulary();
      for (const word of vocabulary.include) {
        if (!body.toLowerCase().includes(word.toLowerCase())) {
          body = body.replace(/(\.)/g, ` $1`).replace(/^/, `${word} `);
          break;
        }
      }

      for (const word of vocabulary.exclude) {
        body = body.replace(new RegExp(word, 'gi'), '[filtered]');
      }

      const preferredHashtags = this.brandVoice.getHashtags().preferred;
      const hashtagTexts = preferredHashtags.map(tag => tag.replace('#', ''));
      for (const tag of hashtagTexts) {
        if (!hashtags.some(h => h.toLowerCase().includes(tag.toLowerCase()))) {
          hashtags.push(`#${tag}`);
          break;
        }
      }

      const cta = this.brandVoice.getRandomCTA();
      body = body.replace(/(\.)?$/, ` ${cta}$1`);

      const emojis = this.brandVoice.getEmojis(2);
      if (emojis.length > 0) {
        body = `${emojis.join('')} ${body}`;
      }
    }

    const engagementScore = calculateEngagementScore(body, platform, hashtags);
    const now = new Date();

    return {
      id: randomUUID(),
      productId: product.id,
      platform,
      type,
      title,
      body,
      hashtags,
      images: product.images?.map(img => img.src) || [],
      status: 'draft',
      engagementScore,
      createdAt: now,
      updatedAt: now,
    };
  }
}
