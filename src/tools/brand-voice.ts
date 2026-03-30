import { readFile } from 'fs/promises';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export interface BrandVoiceConfig {
  tone: string[];
  vocabulary: {
    include: string[];
    exclude: string[];
  };
  hashtags: {
    preferred: string[];
    avoid: string[];
  };
  cta: {
    style: string;
    examples: string[];
  };
  emoji: {
    usageLevel: 'none' | 'minimal' | 'moderate' | 'high';
    preferred: string[];
  };
}

let cachedConfig: BrandVoiceConfig | null = null;

export async function loadBrandVoice(): Promise<BrandVoiceConfig> {
  if (cachedConfig) return cachedConfig;
  
  const configPath = resolve(__dirname, '../../config/brand-voice.json');
  const content = await readFile(configPath, 'utf-8');
  cachedConfig = JSON.parse(content);
  return cachedConfig;
}

export class BrandVoice {
  private config: BrandVoiceConfig;

  constructor(config: BrandVoiceConfig) {
    this.config = config;
  }

  getTone(): string[] {
    return this.config.tone;
  }

  getVocabulary(): BrandVoiceConfig['vocabulary'] {
    return this.config.vocabulary;
  }

  getHashtags(): BrandVoiceConfig['hashtags'] {
    return this.config.hashtags;
  }

  getRandomCTA(): string {
    return this.config.cta.examples[Math.floor(Math.random() * this.config.cta.examples.length)];
  }

  getEmojis(count: number): string[] {
    const emojis = this.config.emoji.preferred;
    const shuffled = [...emojis].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, count);
  }
}
