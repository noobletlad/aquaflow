import { randomUUID } from 'crypto';
import { EventEmitter } from 'events';
import { Platform } from './content-generator.js';

export type PostStatus = 'scheduled' | 'published' | 'failed' | 'cancelled';

export interface ScheduledPost {
  id: string;
  contentId: string;
  platform: Platform;
  body: string;
  scheduledAt: Date;
  status: PostStatus;
  publishedAt?: Date;
}

interface OptimalTime {
  day: number;
  hour: number;
  score: number;
}

const OPTIMAL_TIMES: Record<Platform, OptimalTime[]> = {
  instagram: [
    { day: 1, hour: 11, score: 85 },
    { day: 3, hour: 19, score: 90 },
    { day: 5, hour: 12, score: 88 },
  ],
  tiktok: [
    { day: 2, hour: 20, score: 92 },
    { day: 4, hour: 18, score: 89 },
    { day: 6, hour: 14, score: 85 },
  ],
  blog: [
    { day: 2, hour: 9, score: 87 },
    { day: 4, hour: 10, score: 90 },
  ],
  email: [
    { day: 3, hour: 10, score: 88 },
    { day: 5, hour: 9, score: 92 },
  ],
};

export class ContentScheduler extends EventEmitter {
  private posts: Map<string, ScheduledPost> = new Map();
  private timeouts: Map<string, NodeJS.Timeout> = new Map();

  async schedule(post: Omit<ScheduledPost, 'id' | 'status'>): Promise<string> {
    const id = randomUUID();
    const scheduledPost: ScheduledPost = {
      ...post,
      id,
      status: 'scheduled',
    };
    
    this.posts.set(id, scheduledPost);
    this.schedulePublish(id, post.scheduledAt);
    
    return id;
  }

  private schedulePublish(id: string, at: Date): void {
    this.cancelTimeout(id);
    const delay = at.getTime() - Date.now();
    if (delay > 0) {
      const timeout = setTimeout(() => this.publish(id), delay);
      this.timeouts.set(id, timeout);
    }
  }

  private cancelTimeout(id: string): void {
    const existing = this.timeouts.get(id);
    if (existing) {
      clearTimeout(existing);
      this.timeouts.delete(id);
    }
  }

  private async publish(id: string): Promise<void> {
    const post = this.posts.get(id);
    if (!post || post.status !== 'scheduled') return;

    try {
      await new Promise(resolve => setTimeout(resolve, 10));
      post.status = 'published';
      post.publishedAt = new Date();
      this.timeouts.delete(id);
      this.emit('published', post);
    } catch (error) {
      post.status = 'failed';
      this.emit('failed', post, error);
    }
  }

  get(id: string): ScheduledPost | undefined {
    return this.posts.get(id);
  }

  getAll(): ScheduledPost[] {
    return Array.from(this.posts.values());
  }

  getScheduled(): ScheduledPost[] {
    return this.getAll().filter(p => p.status === 'scheduled');
  }

  getPublished(): ScheduledPost[] {
    return this.getAll().filter(p => p.status === 'published');
  }

  getByPlatform(platform: Platform): ScheduledPost[] {
    return this.getAll().filter(p => p.platform === platform);
  }

  getOptimalTimes(platform: Platform): { day: number; hour: number }[] {
    return OPTIMAL_TIMES[platform].map(({ day, hour }) => ({ day, hour }));
  }

  cancel(id: string): boolean {
    const post = this.posts.get(id);
    if (!post || post.status !== 'scheduled') return false;
    
    this.cancelTimeout(id);
    post.status = 'cancelled';
    return true;
  }

  reschedule(id: string, newTime: Date): boolean {
    const post = this.posts.get(id);
    if (!post || post.status !== 'scheduled') return false;
    
    post.scheduledAt = newTime;
    this.schedulePublish(id, newTime);
    
    return true;
  }

  remove(id: string): boolean {
    this.cancelTimeout(id);
    return this.posts.delete(id);
  }

  clear(): void {
    this.posts.clear();
  }
}