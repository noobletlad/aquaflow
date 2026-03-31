import { describe, expect, it, vi, beforeEach } from 'vitest';
import { ContentGenerator, ContentDraft, ContentStatus } from '../../src/tools/content-generator';
import * as brandVoiceModule from '../../src/tools/brand-voice.js';

describe('ContentGenerator', () => {
  const mockProduct = {
    id: 'prod_123',
    title: 'Moss Ball Set',
    description: 'Beautiful live moss balls for aquariums',
    productType: 'Live Plants',
    vendor: 'The Nature Gallery',
    tags: ['moss', 'aquarium', 'live'],
  };

  const mockBrandVoiceConfig: brandVoiceModule.BrandVoiceConfig = {
    tone: ['knowledgeable', 'passionate', 'approachable'],
    vocabulary: {
      include: ['aquascape', 'terrarium', 'ecosystem', 'planted'],
      exclude: ['cheap', 'discount', 'bargain'],
    },
    hashtags: {
      preferred: ['#Aquascaping', '#Terrarium', '#TheNatureGallery', '#PlantedTank'],
      avoid: ['#Sale', '#Discount'],
    },
    cta: {
      style: 'enthusiastic',
      examples: ['Shop now!', 'Discover more!', 'Explore the collection!'],
    },
    emoji: {
      usageLevel: 'moderate',
      preferred: ['🌿', '✨', '🐠', '🌱', '🏺'],
    },
  };

  beforeEach(() => {
    vi.spyOn(brandVoiceModule, 'loadBrandVoice').mockResolvedValue(mockBrandVoiceConfig);
  });

  it('should generate content draft for Instagram', async () => {
    const generator = new ContentGenerator();
    await generator.initialize();
    const draft = await generator.generate({
      product: mockProduct,
      platform: 'instagram',
      type: 'announcement',
    });
    
    expect(draft.platform).toBe('instagram');
    expect(draft.body).toContain(mockProduct.title);
    expect(draft.status).toBe('draft');
    expect(draft.engagementScore).toBeGreaterThan(0);
  });

  it('should generate content draft for Blog', async () => {
    const generator = new ContentGenerator();
    await generator.initialize();
    const draft = await generator.generate({
      product: mockProduct,
      platform: 'blog',
      type: 'educational',
    });
    
    expect(draft.platform).toBe('blog');
    expect(draft.title).toContain(mockProduct.title);
    expect(draft.body).toContain('## Introduction');
  });

  it('should calculate engagement score', async () => {
    const generator = new ContentGenerator();
    await generator.initialize();
    const draft = await generator.generate({
      product: mockProduct,
      platform: 'instagram',
      type: 'announcement',
    });
    
    expect(typeof draft.engagementScore).toBe('number');
    expect(draft.engagementScore).toBeGreaterThanOrEqual(0);
    expect(draft.engagementScore).toBeLessThanOrEqual(100);
  });

  it('should include preferred hashtags from brand voice', async () => {
    const generator = new ContentGenerator();
    await generator.initialize();
    const draft = await generator.generate({
      product: mockProduct,
      platform: 'instagram',
      type: 'announcement',
    });

    const hasPreferredHashtag = draft.hashtags.some(tag => 
      ['#Aquascaping', '#Terrarium', '#TheNatureGallery', '#PlantedTank'].includes(tag)
    );
    expect(hasPreferredHashtag).toBe(true);
  });

  it('should include emojis from brand voice', async () => {
    const generator = new ContentGenerator();
    await generator.initialize();
    const draft = await generator.generate({
      product: mockProduct,
      platform: 'instagram',
      type: 'announcement',
    });

    const hasBrandEmoji = draft.body.includes('🌿') || draft.body.includes('✨') || 
                         draft.body.includes('🐠') || draft.body.includes('🌱') || draft.body.includes('🏺');
    expect(hasBrandEmoji).toBe(true);
  });

  it('should include CTA from brand voice config', async () => {
    const generator = new ContentGenerator();
    await generator.initialize();
    const draft = await generator.generate({
      product: mockProduct,
      platform: 'instagram',
      type: 'announcement',
    });

    const ctaExamples = ['Shop now!', 'Discover more!', 'Explore the collection!'];
    const hasCTA = ctaExamples.some(cta => draft.body.includes(cta));
    expect(hasCTA).toBe(true);
  });

  it('should include vocabulary include words in content', async () => {
    const generator = new ContentGenerator();
    await generator.initialize();
    const draft = await generator.generate({
      product: mockProduct,
      platform: 'instagram',
      type: 'announcement',
    });

    const vocabInclude = ['aquascape', 'terrarium', 'ecosystem', 'planted'];
    const hasVocabWord = vocabInclude.some(word => draft.body.toLowerCase().includes(word));
    expect(hasVocabWord).toBe(true);
  });

  it('should exclude vocabulary avoid words from content', async () => {
    const generator = new ContentGenerator();
    await generator.initialize();
    const draft = await generator.generate({
      product: mockProduct,
      platform: 'instagram',
      type: 'announcement',
    });

    expect(draft.body.toLowerCase()).not.toContain('cheap');
    expect(draft.body.toLowerCase()).not.toContain('discount');
    expect(draft.body.toLowerCase()).not.toContain('bargain');
  });
});
