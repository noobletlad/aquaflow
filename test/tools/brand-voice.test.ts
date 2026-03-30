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
});
