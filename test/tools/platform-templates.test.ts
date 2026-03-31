import { describe, expect, it } from 'vitest';
import { PlatformTemplates, createInstagramCaption, createTikTokCaption, createBlogPost, createEmail } from '../../src/tools/platform-templates';

describe('PlatformTemplates', () => {
  const mockProduct = {
    title: 'Moss Ball Set',
    description: 'Beautiful live moss balls for aquariums',
    productType: 'Live Plants',
    vendor: 'The Nature Gallery',
    tags: ['moss', 'aquarium', 'live'],
  };

  it('should create Instagram caption with hashtags', () => {
    const caption = createInstagramCaption(mockProduct);
    expect(caption).toContain(mockProduct.title);
    expect(caption).toContain('#Aquascaping');
    expect(caption.length).toBeLessThanOrEqual(2200);
  });

  it('should create TikTok caption under character limit', () => {
    const caption = createTikTokCaption(mockProduct);
    expect(caption).toContain(mockProduct.title);
    expect(caption.length).toBeLessThanOrEqual(220);
  });

  it('should create blog post with structure', () => {
    const post = createBlogPost(mockProduct);
    expect(post.title).toContain(mockProduct.title);
    expect(post.body).toContain('## Introduction');
    expect(post.body).toContain('## Why Choose');
    expect(post.metaDescription).toBeDefined();
  });

  it('should create email with subject and body', () => {
    const email = createEmail(mockProduct);
    expect(email.subject).toContain(mockProduct.title);
    expect(email.preheader).toBeDefined();
    expect(email.body).toContain('##');
  });
});