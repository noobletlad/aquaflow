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
  
  try {
    const content = await readFile(configPath, 'utf-8');
    cachedConfig = JSON.parse(content);
  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to load brand voice config from ${configPath}: ${error.message}`);
    }
    throw new Error(`Failed to load brand voice config from ${configPath}: Unknown error`);
  }
  
  return cachedConfig!;
}

export class BrandVoice {
  private config: BrandVoiceConfig;
  private randomSource: () => number;

  constructor(config: BrandVoiceConfig, randomSource?: () => number) {
    this.config = config;
    this.randomSource = randomSource ?? Math.random;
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
    const index = Math.floor(this.randomSource() * this.config.cta.examples.length);
    return this.config.cta.examples[index];
  }

  getEmojis(count: number): string[] {
    if (count < 0) {
      throw new Error('Count must be a non-negative number');
    }
    const emojis = this.config.emoji.preferred;
    const shuffled = [...emojis].sort(() => 0.5 - this.randomSource());
    return shuffled.slice(0, count);
  }
}
