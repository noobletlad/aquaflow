import { describe, expect, it, vi } from 'vitest';
import { ContentGenerator, ContentDraft, ContentStatus } from '../../src/tools/content-generator';

describe('ContentGenerator', () => {
  const mockProduct = {
    id: 'prod_123',
    title: 'Moss Ball Set',
    description: 'Beautiful live moss balls for aquariums',
    productType: 'Live Plants',
    vendor: 'The Nature Gallery',
    tags: ['moss', 'aquarium', 'live'],
  };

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
});
