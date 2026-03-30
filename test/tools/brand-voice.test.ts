import { describe, expect, it } from 'vitest';
import { BrandVoice, loadBrandVoice } from '../../src/tools/brand-voice';

describe('BrandVoice', () => {
  it('should load brand voice config', async () => {
    const config = await loadBrandVoice();
    expect(config.tone).toContain('knowledgeable');
    expect(config.tone).toContain('passionate');
  });

  it('should return vocabulary preferences', async () => {
    const config = await loadBrandVoice();
    expect(config.vocabulary.include).toContain('aquascape');
    expect(config.vocabulary.exclude).toContain('cheap');
  });

  it('should return hashtag preferences', async () => {
    const config = await loadBrandVoice();
    expect(config.hashtags.preferred).toContain('#Aquascaping');
  });

  describe('BrandVoice class', () => {
    const mockConfig = {
      tone: ['friendly', 'professional'],
      vocabulary: { include: ['test'], exclude: ['bad'] },
      hashtags: { preferred: ['#test'], avoid: ['#bad'] },
      cta: { style: 'exciting', examples: ['Buy now!', 'Learn more!', 'Get started!'] },
      emoji: { usageLevel: 'moderate' as const, preferred: ['🚀', '💙', '✨'] },
    };

    it('should return tone', () => {
      const brandVoice = new BrandVoice(mockConfig);
      expect(brandVoice.getTone()).toEqual(['friendly', 'professional']);
    });

    it('should return vocabulary', () => {
      const brandVoice = new BrandVoice(mockConfig);
      expect(brandVoice.getVocabulary()).toEqual({ include: ['test'], exclude: ['bad'] });
    });

    it('should return hashtags', () => {
      const brandVoice = new BrandVoice(mockConfig);
      expect(brandVoice.getHashtags()).toEqual({ preferred: ['#test'], avoid: ['#bad'] });
    });

    it('should return random CTA using custom random source', () => {
      const mockRandom = () => 0.5;
      const brandVoice = new BrandVoice(mockConfig, mockRandom);
      expect(brandVoice.getRandomCTA()).toBe('Learn more!');
    });

    it('should return emojis using custom random source', () => {
      const mockRandom = () => 0.5;
      const brandVoice = new BrandVoice(mockConfig, mockRandom);
      const emojis = brandVoice.getEmojis(2);
      expect(emojis).toHaveLength(2);
    });

    it('should return empty array when count is 0', () => {
      const brandVoice = new BrandVoice(mockConfig);
      expect(brandVoice.getEmojis(0)).toEqual([]);
    });

    it('should throw error for negative count', () => {
      const brandVoice = new BrandVoice(mockConfig);
      expect(() => brandVoice.getEmojis(-1)).toThrow('Count must be a non-negative number');
    });
  });
});
