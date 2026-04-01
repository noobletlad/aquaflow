import { describe, expect, it, vi, beforeEach } from 'vitest';
import { ContentScheduler, ScheduledPost } from '../../src/tools/content-scheduler';

describe('ContentScheduler', () => {
  let scheduler: ContentScheduler;

  beforeEach(() => {
    scheduler = new ContentScheduler();
  });

  const mockPost: Omit<ScheduledPost, 'id' | 'status'> = {
    contentId: 'draft_1',
    platform: 'instagram',
    body: 'Test post',
    scheduledAt: new Date(Date.now() + 86400000),
  };

  it('should schedule a post', async () => {
    const postId = await scheduler.schedule(mockPost);
    expect(postId).toBeDefined();
    
    const scheduled = scheduler.getScheduled();
    expect(scheduled).toHaveLength(1);
  });

  it('should get optimal posting times', () => {
    const times = scheduler.getOptimalTimes('instagram');
    expect(times).toBeDefined();
    expect(Array.isArray(times)).toBe(true);
  });

  it('should cancel scheduled post', async () => {
    const postId = await scheduler.schedule(mockPost);
    const cancelled = scheduler.cancel(postId);
    
    expect(cancelled).toBe(true);
    expect(scheduler.getScheduled()).toHaveLength(0);
  });

  it('should get posts by platform', async () => {
    await scheduler.schedule(mockPost);
    await scheduler.schedule({
      ...mockPost,
      contentId: 'draft_2',
      platform: 'blog',
      scheduledAt: new Date(Date.now() + 86400000),
    });
    
    const instagramPosts = scheduler.getByPlatform('instagram');
    expect(instagramPosts).toHaveLength(1);
  });

  it('should emit published event', async () => {
    const shortPost: Omit<ScheduledPost, 'id' | 'status'> = {
      contentId: 'draft_1',
      platform: 'instagram',
      body: 'Test post',
      scheduledAt: new Date(Date.now() + 50),
    };
    
    const postId = await scheduler.schedule(shortPost);
    const publishedPost = await new Promise<ScheduledPost>((resolve) => {
      scheduler.on('published', (post) => resolve(post));
    });
    
    expect(publishedPost.id).toBe(postId);
    expect(publishedPost.status).toBe('published');
    expect(publishedPost.publishedAt).toBeDefined();
  });

  it('should reschedule a post', async () => {
    const postId = await scheduler.schedule(mockPost);
    const newTime = new Date(Date.now() + 172800000);
    
    const result = scheduler.reschedule(postId, newTime);
    expect(result).toBe(true);
    
    const post = scheduler.get(postId);
    expect(post?.scheduledAt.getTime()).toBe(newTime.getTime());
  });

  it('should cancel old timeout when rescheduling', async () => {
    const shortPost: Omit<ScheduledPost, 'id' | 'status'> = {
      contentId: 'draft_1',
      platform: 'instagram',
      body: 'Test post',
      scheduledAt: new Date(Date.now() + 100),
    };
    
    const postId = await scheduler.schedule(shortPost);
    const newTime = new Date(Date.now() + 200);
    scheduler.reschedule(postId, newTime);
    
    await new Promise(resolve => setTimeout(resolve, 120));
    
    const post = scheduler.get(postId);
    expect(post?.status).toBe('scheduled');
  });

  it('should remove a post', async () => {
    const postId = await scheduler.schedule(mockPost);
    const result = scheduler.remove(postId);
    
    expect(result).toBe(true);
    expect(scheduler.get(postId)).toBeUndefined();
  });

  it('should return false when cancelling non-scheduled post', async () => {
    const postId = await scheduler.schedule(mockPost);
    scheduler.cancel(postId);
    
    const result = scheduler.cancel(postId);
    expect(result).toBe(false);
  });

  it('should return false when rescheduling non-scheduled post', async () => {
    const postId = await scheduler.schedule(mockPost);
    scheduler.cancel(postId);
    
    const result = scheduler.reschedule(postId, new Date());
    expect(result).toBe(false);
  });

  it('should return false when removing non-existent post', () => {
    const result = scheduler.remove('non-existent-id');
    expect(result).toBe(false);
  });
});